# Tree Globe - Interactive 3D Tree Species Explorer

An interactive 3D globe application that displays native tree species by region. Built with React and Globe.gl.

**🌐 [View Live Demo](#)** _(Deploy to see your live URL here!)_

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/FinanceJT/Tree-Globe-App)

## Features

- **Interactive 3D Globe**: Rotate, zoom, and explore a beautiful 3D representation of Earth
- **60 Tree Species**: Comprehensive data covering 10 species from each major continent
- **Detailed Information**: Click any marker to view:
  - Common name
  - Scientific name
  - Continent/Region
  - Detailed description
  - Habitat information
- **Search Functionality**: Search by tree name or scientific name
- **Filter by Continent**: Filter trees by continent (North America, South America, Europe, Africa, Asia, Australia)
- **Responsive Design**: Works seamlessly on desktop and mobile devices
- **Visual Effects**: Animated rings around markers for better visibility
- **Auto-rotation**: Globe automatically rotates for continuous exploration

## Technologies Used

- **React**: UI framework
- **Globe.gl**: WebGL-powered globe visualization
- **Three.js**: 3D graphics library
- **Vite**: Fast build tool and development server

## Quick Start

### Local Development

```bash
# Install dependencies
npm install

# Start development server
npm run dev
```

Visit `http://localhost:3000` to see the app.

### Production Build

```bash
# Build for production
npm run build

# Preview production build locally
npm run preview
```

## Deployment

### Deploy to Vercel (Recommended)

**Option 1: Via Vercel Dashboard**
1. Push your code to GitHub
2. Visit [vercel.com](https://vercel.com) and sign in
3. Click "Add New Project"
4. Import your GitHub repository
5. Click "Deploy" (Vercel auto-detects Vite configuration)
6. Your site will be live in ~60 seconds!

**Option 2: Via Vercel CLI**
```bash
# Install Vercel CLI
npm install -g vercel

# Login to Vercel
vercel login

# Deploy to production
vercel --prod
```

### Deploy to Netlify

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login to Netlify
netlify login

# Deploy
netlify deploy --prod
```

### Build Configuration

The project includes optimized production settings:
- **Code splitting**: Globe.gl, Three.js, and React are split into separate chunks
- **Local assets**: Globe textures are bundled locally for offline reliability
- **Optimized build**: ~2MB total size (gzipped: ~600KB)

## Usage

1. **Explore**: Click and drag to rotate the globe
2. **Zoom**: Scroll to zoom in and out
3. **Select**: Click on any green marker to view tree information
4. **Search**: Use the search bar to find specific trees
5. **Filter**: Select a continent from the dropdown to filter species
6. **Clear**: Click "Clear Filters" to reset search and filters

## Tree Species Included

The application includes 10 native tree species from each of the following continents:

- **North America**: Douglas Fir, Sugar Maple, American Elm, Redwood, White Oak, Ponderosa Pine, Bald Cypress, Yellow Birch, Black Walnut, Paper Birch
- **South America**: Brazil Nut Tree, Pau Brasil, Jacaranda, Monkey Puzzle Tree, Ceibo, Alerce, Quebracho Colorado, Wax Palm, Kapok Tree, Pink Trumpet Tree
- **Europe**: English Oak, Silver Birch, Scots Pine, European Beech, Cork Oak, Norway Spruce, Sweet Chestnut, European Larch, Common Ash, Olive Tree
- **Africa**: Baobab, Acacia, African Mahogany, Marula, Fever Tree, Mopane, African Blackwood, Sausage Tree, Quiver Tree, Tamboti
- **Asia**: Cherry Blossom, Teak, Banyan Tree, Bamboo, Sal Tree, Deodar Cedar, Neem, Chinese Elm, Sandalwood, Ginkgo
- **Australia/Oceania**: Eucalyptus, Kauri, Wattle, Bottle Tree, Huon Pine, Pohutukawa, Jarrah, Silver Fern, Rimu, Blackwood

## Project Structure

```
Tree-Globe-App/
├── src/
│   ├── components/
│   │   ├── TreeGlobe.jsx       # Main globe component
│   │   ├── TreeGlobe.css
│   │   ├── TreeInfo.jsx        # Tree information panel
│   │   ├── TreeInfo.css
│   │   ├── SearchFilter.jsx    # Search and filter controls
│   │   └── SearchFilter.css
│   ├── data/
│   │   └── treeData.js         # Tree species data
│   ├── App.jsx                 # Main application component
│   ├── App.css
│   └── main.jsx                # Application entry point
├── index.html
├── vite.config.js
└── package.json
```

## Future Enhancements

- Add more tree species
- Include photos of each tree
- Add seasonal variations
- Include conservation status
- Add educational quizzes
- Multi-language support
- Climate zone visualization

## License

ISC
