# Food Wheel 🍽️

A fun TypeScript React app with a spin wheel to help you decide what to eat!

## Features

- 🎡 Interactive spin wheel to randomly select food
- ✏️ Edit food items with title, location (enum), and type
- 📝 Add, edit, and delete food items
- 💾 Export and import JSON data
- 🎨 Beautiful, modern UI

## Getting Started

### Install Dependencies

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

### Build for Production

```bash
npm run build
```

## Food Data Structure

Each food item has:
- `title`: string - The name of the food
- `location`: Location enum - Where to get the food (Home, Restaurant, Delivery, Fast Food, Cafe, Food Truck, Other)
- `type`: string - The type/cuisine of food

## Editing Data

You can edit food items directly in the app, or modify the `src/data/foods.json` file. The app also supports exporting and importing JSON files for easy data management.

