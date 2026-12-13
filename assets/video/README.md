# Папка с видео для лендинга XRocket (5 кейсов ИИ-аватаров)

Положите сжатые видеофайлы (4–10 МБ каждый) в эту папку с именами:
- `case-realty.mp4` (Риелтор продавец-банкрот)
- `case-edtech.mp4` (Онлайн-школа олимпиадной астрономии Apex)
- `case-machinery.mp4` (Ошибки при покупке б/у спецтехники)
- `case-law.mp4` (Юриспруденция / подписание документов в полиции)
- `case-dental.mp4` (Стоматология / 3 зубные пасты)

Команда быстрого сжатия через ffmpeg:
```bash
ffmpeg -i input.mp4 -vcodec libx264 -crf 26 -preset fast -vf "scale=-2:1280" -acodec aac -b:a 128k -movflags +faststart output.mp4
```
