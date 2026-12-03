# Local video fixture

`src/assets/paper-garden.mp4` is a short, silent, original geometric animation generated locally for the Paper Garden sample. It uses no third-party media or external source. It is a UI fixture only, not licensed content or a production media grant.

The clip uses FFmpeg `libx264`, 320×180, 24 fps, 5 seconds, `yuv420p`, with no audio and fast-start MP4 metadata. Recreate only when intentionally replacing the checked-in asset; `-n` makes the command fail rather than overwrite an existing file:

```sh
ffmpeg -hide_banner -loglevel error -n -f lavfi -i 'color=c=0xF5F8F1:s=320x180:r=24:d=5' \
  -vf "drawbox=x=0:y=150:w=320:h=30:color=0xDDEADF:t=fill,drawbox=x=156:y=86:w=8:h=64:color=0x698B6C:t=fill,drawbox=x=128:y=25:w=64:h=40:color=0xE6A278:t=fill:enable='gte(t,0.4)',drawbox=x=92:y=54:w=60:h=50:color=0xE6A278:t=fill:enable='gte(t,1.0)',drawbox=x=168:y=54:w=60:h=50:color=0xE6A278:t=fill:enable='gte(t,1.2)',drawbox=x=128:y=92:w=64:h=40:color=0xE6A278:t=fill:enable='gte(t,1.7)',drawbox=x=142:y=64:w=36:h=30:color=0xE7C76A:t=fill:enable='gte(t,2.2)',drawbox=x=100:y=112:w=60:h=40:color=0x9CB885:t=fill:enable='gte(t,2.5)',drawbox=x=244:y=20:w=50:h=50:color=0xE7C76A:t=fill:enable='gte(t,3.0)',drawbox=x=232:y=72:w=64:h=48:color=0x9CB885:t=fill:enable='gte(t,3.5)',drawbox=x=244:y=124:w=50:h=26:color=0xE6A278:t=fill:enable='gte(t,4.0)',drawbox=x=196:y=22:w=40:h=40:color=0xE7C76A:t=fill:enable='gte(t,4.5)'" \
  -an -c:v libx264 -preset veryslow -crf 34 -pix_fmt yuv420p -movflags +faststart -t 5 \
  src/assets/paper-garden.mp4
```

The other fictional catalog item intentionally has no playable media. The local child view does not treat its approval as a playable clip.
