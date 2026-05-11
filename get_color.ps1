Add-Type -AssemblyName System.Drawing
$bmp = New-Object System.Drawing.Bitmap("d:\PROJECT WEB\myBCA\assets\images\gebyar.png")
$c = $bmp.GetPixel(1, 1)
$c2 = $bmp.GetPixel($bmp.Width - 1, 1)
Write-Output "Top-Left: #$($c.R.ToString('X2'))$($c.G.ToString('X2'))$($c.B.ToString('X2'))"
Write-Output "Top-Right: #$($c2.R.ToString('X2'))$($c2.G.ToString('X2'))$($c2.B.ToString('X2'))"
