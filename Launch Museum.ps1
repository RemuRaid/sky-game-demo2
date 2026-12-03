param([switch]$CheckOnly, [int]$FirstPort = 5173)

$ErrorActionPreference = 'Stop'

function Test-Museum($Port) {
    try {
        $response = Invoke-WebRequest -Uri "http://127.0.0.1:$Port/museum-of-worlds/" -UseBasicParsing -TimeoutSec 2
        return $response.StatusCode -eq 200 -and $response.Content -match '<title>The Museum of Worlds</title>'
    } catch {
        return $false
    }
}

function Test-Port($Port) {
    $listener = [Net.Sockets.TcpListener]::new([Net.IPAddress]::Loopback, $Port)
    try {
        $listener.Start()
        return $true
    } catch [Net.Sockets.SocketException] {
        return $false
    } finally {
        $listener.Stop()
    }
}

$lock = [Threading.Mutex]::new($false, 'Local\MuseumOfWorldsLauncher')
$locked = $false
try {
    try {
        $locked = $lock.WaitOne([TimeSpan]::FromMinutes(3))
    } catch [Threading.AbandonedMutexException] {
        $locked = $true
    }
    if (!$locked) { throw 'The museum is already starting. Try again in a moment.' }

    $ports = $FirstPort..($FirstPort + 4)
    $port = $ports | Where-Object { Test-Museum $_ } | Select-Object -First 1
    if (!$port) {
        $port = $ports | Where-Object { Test-Port $_ } | Select-Object -First 1
        if (!$port) { throw 'The local ports reserved for the museum are in use.' }

        if (!(Get-Command npm.cmd -ErrorAction SilentlyContinue)) {
            throw 'Install Node.js with npm, then double-click the museum shortcut again.'
        }

        $logFolder = Join-Path $env:LOCALAPPDATA 'Museum of Worlds'
        New-Item -Path $logFolder -ItemType Directory -Force | Out-Null

        if (!(Test-Path (Join-Path $PSScriptRoot 'node_modules/vite/bin/vite.js'))) {
            $install = Start-Process -FilePath $env:ComSpec -ArgumentList '/d /c npm.cmd install --no-audit --no-fund' -WorkingDirectory $PSScriptRoot -WindowStyle Hidden -Wait -PassThru -RedirectStandardOutput (Join-Path $logFolder 'install.log') -RedirectStandardError (Join-Path $logFolder 'install-errors.log')
            if ($install.ExitCode -ne 0) { throw "npm install failed. See $logFolder\install-errors.log." }
        }

        $server = Start-Process -FilePath $env:ComSpec -ArgumentList "/d /c npm.cmd run dev -- --port $port --strictPort" -WorkingDirectory $PSScriptRoot -WindowStyle Hidden -PassThru -RedirectStandardOutput (Join-Path $logFolder "server-$port.log") -RedirectStandardError (Join-Path $logFolder "server-$port-errors.log")
        $deadline = (Get-Date).AddSeconds(35)
        while (!(Test-Museum $port)) {
            if ($server.HasExited -or (Get-Date) -gt $deadline) {
                throw "The game server could not start. See $logFolder\server-$port-errors.log."
            }
            Start-Sleep -Milliseconds 300
        }
    }

    $url = "http://127.0.0.1:$port/museum-of-worlds/"
    if ($CheckOnly) { Write-Output $url }
    else { Start-Process $url }
} catch {
    if ($CheckOnly) { throw }
    Add-Type -AssemblyName System.Windows.Forms
    [Windows.Forms.MessageBox]::Show($_.Exception.Message, 'The Museum of Worlds', 'OK', 'Error') | Out-Null
    exit 1
} finally {
    if ($locked) { $lock.ReleaseMutex() }
    $lock.Dispose()
}
