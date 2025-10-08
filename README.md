# 🚗 Car Showcase Website

A modern, responsive car showcase platform built with Next.js, TypeScript, and Tailwind CSS. Browse through an extensive collection of vehicles with advanced filtering, search capabilities, and detailed car information.

![TypeScript](https://img.shields.io/badge/-TypeScript-black?style=for-the-badge&logoColor=white&logo=typescript&color=3178C6)
![Next.js](https://img.shields.io/badge/-Next_JS-black?style=for-the-badge&logoColor=white&logo=nextdotjs&color=000000)
![Tailwind CSS](https://img.shields.io/badge/-Tailwind_CSS-black?style=for-the-badge&logoColor=white&logo=tailwindcss&color=06B6D4)

## 📋 Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Getting Started](#getting-started)
- [Project Structure](#project-structure)
- [Configuration](#configuration)
- [License](#license)

## 🎯 Overview

This car showcase website leverages Next.js server-side rendering to deliver a fast, SEO-optimized experience. Users can explore various car models with comprehensive specifications, filter by multiple criteria, and enjoy a seamless browsing experience across all devices.

## ✨ Features

- **Dynamic Car Catalog** - Browse an extensive collection of vehicles with detailed specifications
- **Advanced Search & Filtering** - Filter cars by manufacturer, model, year, fuel type, and more
- **Server-Side Rendering** - Optimized performance with Next.js SSR capabilities
- **Responsive Design** - Fully responsive interface that works seamlessly on all devices
- **Pagination Support** - Navigate through large datasets efficiently
- **SEO Optimized** - Enhanced metadata and structure for better search engine visibility
- **Type-Safe Development** - Built with TypeScript for robust code quality
- **Modern UI/UX** - Clean, intuitive interface with smooth animations

## 🛠️ Tech Stack

- **Framework:** Next.js 13+
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **API Integration:** RapidAPI (Cars by API Ninjas)
- **Image Service:** Imagin Studio API

## 🚀 Getting Started

### Prerequisites

Ensure you have the following installed:

- [Node.js](https://nodejs.org/) (v18 or higher)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)
- [Git](https://git-scm.com/)

### Installation

1. **Clone the repository**

```bash
git clone <your-repository-url>
cd car-showcase
```

2. **Install dependencies**

```bash
npm install
# or
yarn install
```

3. **Set up environment variables**

Create a `.env.local` file in the root directory:

```env
NEXT_PUBLIC_RAPID_API_KEY=your_rapid_api_key_here
NEXT_PUBLIC_IMAGIN_API_KEY=your_imagin_api_key_here
```

To get your API keys:
- **RapidAPI:** Sign up at [RapidAPI](https://rapidapi.com/) and subscribe to the Cars by API Ninjas API
- **Imagin Studio:** Register at [Imagin Studio](https://www.imagin.studio/solutions/api) for car images

4. **Run the development server**

```bash
npm run dev
# or
yarn dev
```

5. **Open your browser**

Navigate to [http://localhost:3000](http://localhost:3000) to see your application.

## 📁 Project Structure

```
car-showcase/
├── app/                    # Next.js app directory
├── components/            # Reusable React components
├── constants/            # Static data and configurations
├── public/              # Static assets (images, icons)
├── styles/             # Global styles and Tailwind config
├── types/             # TypeScript type definitions
├── utils/            # Utility functions and helpers
└── .env.local       # Environment variables (not in repo)
```

## ⚙️ Configuration

### Tailwind CSS

The project uses custom Tailwind configurations for colors, fonts, and background patterns. Modify `tailwind.config.js` to customize the design system.

### API Integration

Car data is fetched from the RapidAPI Cars database. Update the API endpoints in your utility functions if you want to use a different data source.

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

---

**Developed by Sabidev**

Built with ❤️ using Next.js and TypeScript