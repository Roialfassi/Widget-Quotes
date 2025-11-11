# ✨ Inspirational Quotes App

A beautiful Kivy-based mobile application that displays inspirational quotes and helpful tips to brighten your day and bring a smile to your face!

## Features

- 📱 Beautiful, user-friendly interface optimized for mobile
- 💫 40+ carefully curated inspirational quotes
- 💡 Practical tips accompanying each quote
- 🎨 Smooth animations and attractive design
- ❤️ Interactive "Like" button with visual feedback
- 🔄 Easy navigation to discover new quotes
- 📱 Portrait orientation optimized for phone usage

## Screenshots

The app features:
- Clean, readable text with a calming color scheme
- Large, easy-to-tap buttons
- Smooth fade-in animations for quotes
- Scrollable quote display for longer content

## Requirements

- Python 3.7+
- Kivy 2.3.0
- Buildozer (for Android deployment)

## Installation

### Running on Desktop (for testing)

1. Clone the repository:
```bash
git clone <repository-url>
cd Widget-Quotes
```

2. Install dependencies:
```bash
pip install -r requirements.txt
```

3. Run the app:
```bash
python main.py
```

### Building for Android

#### Prerequisites

For building Android APKs, you need a Linux environment (Ubuntu recommended) or WSL2 on Windows.

1. **Install system dependencies (Ubuntu/Debian):**
```bash
sudo apt update
sudo apt install -y git zip unzip openjdk-17-jdk python3-pip autoconf libtool pkg-config zlib1g-dev libncurses5-dev libncursesw5-dev libtinfo5 cmake libffi-dev libssl-dev
```

2. **Install Python dependencies:**
```bash
pip install --upgrade pip
pip install -r requirements.txt
```

3. **Initialize Buildozer (first time only):**
```bash
buildozer init
```
Note: A buildozer.spec file is already included, so you can skip this step.

4. **Build the APK:**
```bash
buildozer -v android debug
```

This will:
- Download the Android SDK and NDK
- Download required dependencies
- Compile the app
- Generate an APK file in the `bin/` directory

The first build takes 30-60 minutes as it downloads and sets up everything. Subsequent builds are much faster (5-10 minutes).

5. **Find your APK:**
```bash
ls bin/*.apk
```

The APK will be named something like: `inspirationalquotes-1.0-arm64-v8a-debug.apk`

#### Installing on Android Device

1. **Enable Developer Options on your Android device:**
   - Go to Settings > About Phone
   - Tap "Build Number" 7 times
   - Go back to Settings > Developer Options
   - Enable "USB Debugging"

2. **Transfer and install the APK:**

   **Method 1 - ADB (Android Debug Bridge):**
   ```bash
   sudo apt install android-tools-adb  # Install ADB if not present
   adb devices  # Check if device is connected
   adb install bin/inspirationalquotes-1.0-arm64-v8a-debug.apk
   ```

   **Method 2 - File Transfer:**
   - Copy the APK to your phone via USB, email, or cloud storage
   - Open the APK file on your phone
   - Allow installation from unknown sources if prompted
   - Install the app

## Project Structure

```
Widget-Quotes/
├── main.py              # Main application file
├── quotes.py            # Collection of inspirational quotes
├── buildozer.spec       # Android build configuration
├── requirements.txt     # Python dependencies
└── README.md           # This file
```

## Customization

### Adding More Quotes

Edit `quotes.py` and add new entries to the `QUOTES` list:

```python
{
    "quote": "Your inspirational quote here",
    "tip": "A helpful tip related to the quote",
    "author": "Quote Author"
}
```

### Changing Colors

Edit `main.py` and modify the color values:
- `Window.clearcolor` - Background color (line 36)
- Button colors - `background_color` parameters (lines 88, 98)
- Text colors - `color` parameters in Label widgets

Colors are in RGBA format (Red, Green, Blue, Alpha), with values from 0 to 1.

### Changing App Name or Version

Edit `buildozer.spec`:
- Line 4: `title = Your App Name`
- Line 7: `package.name = yourappname`
- Line 16: `version = 1.1`

## Troubleshooting

### Desktop Testing Issues

**Problem:** `ModuleNotFoundError: No module named 'kivy'`
**Solution:** Install Kivy: `pip install kivy`

**Problem:** Window doesn't appear
**Solution:** Check that you have proper graphics drivers installed

### Android Build Issues

**Problem:** Build fails with Java errors
**Solution:** Ensure you have Java 17 installed:
```bash
java -version
sudo update-alternatives --config java  # Select Java 17
```

**Problem:** Out of memory during build
**Solution:** Increase system swap space or use a machine with more RAM

**Problem:** NDK/SDK download fails
**Solution:** Check internet connection and try again. Downloads are large (several GB)

**Problem:** APK won't install on phone
**Solution:**
- Check if you enabled "Install from Unknown Sources"
- Verify the APK matches your device architecture (arm64-v8a for most modern phones)
- Try building with: `buildozer android debug` again

### Common Buildozer Commands

```bash
# Clean build files (use if build is broken)
buildozer android clean

# Build release APK (for production)
buildozer android release

# View detailed logs
buildozer -v android debug

# Deploy directly to connected device
buildozer android debug deploy run
```

## Performance Tips

- The app is lightweight and should run smoothly on any device with Android 5.0+
- First launch might be slightly slower as Kivy initializes
- Animations are optimized for smooth performance

## Future Enhancements

Potential features to add:
- Daily notifications with quotes
- Favorite quotes collection
- Share quotes to social media
- Custom quote categories (motivation, happiness, success, etc.)
- Dark mode toggle
- Ability to add custom quotes
- Widget for home screen

## License

This project is open source and available for personal and commercial use.

## Support

If you encounter any issues:
1. Check the Troubleshooting section above
2. Ensure all dependencies are correctly installed
3. Check Kivy documentation: https://kivy.org/doc/stable/
4. Check Buildozer documentation: https://buildozer.readthedocs.io/

## Contributing

Feel free to fork this project and add your own quotes or features! Some ideas:
- Add more quotes to the collection
- Improve the UI design
- Add new features like quote categories
- Optimize animations

---

Made with ❤️ to spread positivity and inspiration!
