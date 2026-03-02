# Farbpalette Manager

Eine Enterprise-Ready React-Anwendung zur Erstellung und Verwaltung von Corporate Design Farbpaletten.

## 🎯 Features

- **3 Farben pro Palette** - Primär, Sekundär und Akzentfarbe als Hex-Code
- **Live-Vorschau** - Farben ändern sich reaktiv bei Eingabe
- **Unbegrenzte Paletten** - Beliebig viele Paletten erstellen und vergleichen
- **Persistenz** - Automatische Speicherung im LocalStorage
- **Validierung** - Echtzeit-Validierung von Hex-Codes mit visuellem Feedback
- **Color-Picker** - Integrierter Farbwähler für einfache Auswahl
- **Responsive Design** - Optimiert für Desktop und Tablet

## 🏗️ Architektur

### Clean Architecture / Domain-Driven Design

```
src/
├── domain/                    # Geschäftslogik (framework-agnostisch)
│   ├── entities/
│   │   ├── Color.ts          # Value Object: Immutable, validiert Hex-Codes
│   │   └── ColorPalette.ts   # Entity: 3 Farben + Name
│   └── repositories/
│       └── IColorPaletteRepository.ts  # Repository Interface
│
├── infrastructure/            # Technische Implementierung
│   └── storage/
│       └── LocalStorageColorPaletteRepository.ts
│
├── presentation/             # React UI Layer
│   ├── components/          # Wiederverwendbare UI-Komponenten
│   │   ├── ColorInput.tsx
│   │   └── PaletteCard.tsx
│   ├── containers/          # Smart Components
│   │   └── PaletteManager.tsx
│   └── context/             # State Management
│       ├── PaletteContext.tsx
│       ├── paletteReducer.ts
│       └── paletteTypes.ts
│
└── shared/                  # Gemeinsame Utilities
    └── types/
        └── Result.ts        # Funktionale Fehlerbehandlung
```

## 🛠️ Technologie-Stack

| Komponente | Version | Begründung |
|------------|---------|------------|
| **React** | 19.x | Modernes UI-Framework mit Hooks |
| **TypeScript** | 5.9 | Typsicherheit, bessere IDE-Unterstützung |
| **Tailwind CSS** | 4.x | Utility-first CSS-Framework |
| **Vite** | 7.x | Schneller Build-Tool mit HMR |
| **Context + Reducer** | Built-in | Leichtgewichtiges State Management |

## 🚀 Installation & Start

### Voraussetzungen

- Node.js 18+ 
- npm 9+

### Installation

```bash
# Abhängigkeiten installieren
npm install
```

### Entwicklung

```bash
# Dev-Server starten (mit Hot Module Replacement)
npm run dev
```

Die App ist dann unter **http://localhost:5173/** erreichbar.

### Build für Production

```bash
# TypeScript kompilieren und bundlen
npm run build

# Build testen
npm run preview
```

### Linting

```bash
# ESLint ausführen
npm run lint
```

## 🧪 Testen

### Manuelle Tests

1. **Palette erstellen:**
   - Klicke auf "Neue Palette"
   - Gib einen Namen ein
   - Ändere die Hex-Codes oder nutze den Color-Picker

2. **Farben ändern:**
   - Tippe einen Hex-Code (z.B. `#FF5733` oder `FF5733`)
   - Die Vorschau aktualisiert sich sofort
   - Ungültige Eingaben werden rot markiert

3. **Persistenz testen:**
   - Erstelle Paletten
   - Lade die Seite neu (F5)
   - Paletten sind wieder da

4. **Performance:**
   - Erstelle viele Paletten
   - Ändere Farben - keine Verzögerung oder Zittern

## 📝 Projektstruktur Details

### Domain Layer

**Color (Value Object)**
- Immutable - kann nicht verändert werden
- Validierung bei Erstellung
- Konvertierung: Hex ↔ RGB
- Kontrastberechnung für Textfarbe

**ColorPalette (Entity)**
- 3 Farben (primär, sekundär, akzent)
- Immutable Update-Methoden (`withPrimary`, `withName`, etc.)
- JSON Serialisierung/Deserialisierung

### State Management

**React Context + Reducer Pattern**

```typescript
// Actions
type PaletteAction =
  | { type: 'LOAD_PALETTES'; payload: ColorPalette[] }
  | { type: 'ADD_PALETTE'; payload: ColorPalette }
  | { type: 'UPDATE_PALETTE'; payload: ColorPalette }
  | { type: 'DELETE_PALETTE'; payload: string }
  | { type: 'SELECT_PALETTE'; payload: string | null }
```

**Vorteile:**
- Vorhersehbarer State-Flow
- Einfach zu testen
- Keine externe Bibliothek nötig
- TypeScript-freundlich

### Repository Pattern

**IColorPaletteRepository Interface**
- Abstraktion der Datenspeicherung
- Einfach austauschbar (z.B. für Backend-API)
- Aktuell: LocalStorage Implementierung

## 🎨 Design-System

### Farben

- **Primär:** Blau (#3B82F6) - Hauptaktionen
- **Erfolg:** Grün (#10B981) - Gültige Eingaben
- **Fehler:** Rot (#EF4444) - Ungültige Eingaben
- **Hintergrund:** Grau-50 bis Grau-100

### Typography

- **Headlines:** Inter, Bold, 24-30px
- **Body:** Inter, Regular, 14-16px
- **Code:** Monospace für Hex-Codes

### Komponenten

**PaletteCard**
- Große Farbvorschau (3 Spalten)
- Editierbare Eingabefelder
- Löschen-Button

**ColorInput**
- Textfeld für Hex-Code
- Color-Picker
- Validierungs-Status (Farbe + Icon)

## 🔧 Erweiterungsmöglichkeiten

- [ ] Export als CSS/SCSS/SASS
- [ ] Export als JSON
- [ ] Drag & Drop zum Sortieren
- [ ] Duplicate Palette Funktion
- [ ] Farb-Harmonie-Vorschläge
- [ ] Kontrast-Check für Accessibility
- [ ] Dark Mode
- [ ] Backend-Integration

## 📄 Lizenz

MIT License - Frei verwendbar und modifizierbar.

---

**Erstellt mit ❤️ für saubere Architektur und gute User Experience**