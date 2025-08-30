import yt_dlp

url = "https://youtube.com/shorts/WtAx8m7xa50?si=qPsauslJPKjCW_em"

ydl_opts = {
    'format': 'best',
    'outtmpl': '%(title)s.%(ext)s'
}

with yt_dlp.YoutubeDL(ydl_opts) as ydl:
    ydl.download([url])