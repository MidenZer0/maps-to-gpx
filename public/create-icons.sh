#!/bin/bash
# Create placeholder icons with ImageMagick or skip if not available
if command -v convert &> /dev/null; then
    # Create 192x192 icon
    convert -size 192x192 xc:'#3b82f6' -fill white -pointsize 60 -gravity center -annotate +0+0 'M→G' icon-192.png
    # Create 512x512 icon
    convert -size 512x512 xc:'#3b82f6' -fill white -pointsize 160 -gravity center -annotate +0+0 'M→G' icon-512.png
    # Create apple touch icon
    convert -size 180x180 xc:'#3b82f6' -fill white -pointsize 50 -gravity center -annotate +0+0 'M→G' apple-touch-icon.png
    echo "Icons created successfully!"
else
    echo "ImageMagick not found. Please create icons manually or install ImageMagick."
    echo "You can create simple icons at: https://favicon.io/favicon-generator/"
fi
