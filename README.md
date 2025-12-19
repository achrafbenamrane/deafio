# Deafio - Sign Language Emoji Translator

A web application that bridges communication between hearing and deaf communities by translating typed text into sign-language-inspired emojis.

## 🚀 Features

- **Text to Emoji Translation**: Convert written text into visual emoji representations
- **Multi-language Support**: Currently supports English, French, and Arabic (extensible)
- **Accessibility First**: Designed with WCAG guidelines and inclusive design principles
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Smooth Animations**: Framer Motion powered transitions and emoji entrance effects

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: shadcn/ui (Radix UI primitives)
- **Animations**: Framer Motion
- **Icons**: Lucide React

## 📁 Project Structure

```
deafio/
├── app/                    # Next.js App Router pages
│   ├── layout.tsx         # Root layout
│   ├── page.tsx          # Home page
│   ├── globals.css       # Global styles
│   ├── translator/       # Translator page
│   │   └── page.tsx
│   └── about/            # About page
│       └── page.tsx
├── components/           # Reusable components
│   ├── ui/              # shadcn/ui components
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   ├── Select.tsx
│   │   └── Card.tsx
│   ├── Translator.tsx   # Main translator component
│   └── EmojiOutput.tsx  # Emoji display component
├── data/                # Data and translations
│   └── signEmojis.ts    # Emoji dictionary and translation logic
├── lib/                 # Utility functions
│   └── utils.ts         # cn() utility for class merging
└── styles/              # Additional styles (if needed)
```

## 🎨 Design Principles

### Accessibility
- High contrast colors for better visibility
- Large, readable typography (minimum 16px)
- Touch-friendly buttons (minimum 44px touch targets)
- Keyboard navigation support
- Screen reader compatibility
- Reduced motion options

### UI Theme
- **Background**: Soft white (#FFFFFF, #F9FAFB)
- **Primary**: Blue (#3B82F6)
- **Secondary**: Teal (#10B981)
- **Accent**: Purple (#8B5CF6)
- **Text**: Dark gray (#1F2937)
- **No dark mode** - intentionally light theme only

## 🚀 Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Run the development server**:
   ```bash
   npm run dev
   ```

3. **Open your browser** and navigate to [http://localhost:3000](http://localhost:3000)

## 📖 Usage

### Translation Process
1. Navigate to the Translator page
2. Select your language (EN/FR/AR)
3. Type your message in the text area
4. Click "Translate to Emojis" or press Enter
5. View the emoji representation of your text

### Supported Words
The app includes a dictionary of common words mapped to relevant emojis:
- Greetings: hello, goodbye, thank you
- Basic concepts: yes, no, please, help
- People: friend, family, mother, father
- Actions: go, come, eat, drink, sleep
- And many more...

## 🔧 Development

### Adding New Emojis
Edit `data/signEmojis.ts` to add new word-emoji mappings:

```typescript
export const signEmojis: Record<string, string> = {
  // Add new mappings here
  'new-word': '🎯',
}
```

### Extending Languages
1. Add new language to `supportedLanguages` array
2. Create language-specific emoji dictionaries
3. Update the Select component options

### Customization
- **Colors**: Modify `tailwind.config.js` theme colors
- **Typography**: Update font sizes in Tailwind config
- **Animations**: Adjust Framer Motion parameters in components

## 📋 Pages

### Home Page (`/`)
- Hero section with mission statement
- Call-to-action button to translator
- Feature highlights

### Translator Page (`/translator`)
- Language selection dropdown
- Large text input area
- Translate button with loading state
- Animated emoji output display

### About Page (`/about`)
- Mission and purpose explanation
- Accessibility commitment
- Important disclaimer about tool limitations

## ⚠️ Important Disclaimer

**This tool is a communication aid, not a substitute for proper sign language.**

Deafio uses simplified emoji representations for common concepts. For accurate sign language communication, please consult with qualified sign language interpreters or certified deaf education professionals.

## 🔮 Future Enhancements

- [ ] Video sign language clips
- [ ] Voice-to-emoji translation
- [ ] Custom emoji creation
- [ ] User feedback system
- [ ] Offline functionality
- [ ] Multi-word phrase recognition
- [ ] Cultural-specific sign variations

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the project
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📞 Contact

For questions, suggestions, or accessibility concerns, please open an issue on GitHub.

---

**Built with ❤️ for inclusive communication**
# deafio
