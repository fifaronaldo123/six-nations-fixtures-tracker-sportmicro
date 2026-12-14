<!-- campaign-validation-warning:start -->
> **Validation warning:** Automated build or test validation did not pass before publication. This project may not work as intended; review and fix it before relying on it. Any claims below that it works or its tests pass may be outdated.
<!-- campaign-validation-warning:end -->

# Six Nations Fixtures Tracker with Sportmicro API

Open-source six nations fixtures tracker powered by the [Sportmicro](https://sportmicro.com) API. Explore Rugby Six Nations data through a practical developer-focused example.

## Overview
This project demonstrates how developers can use [Sportmicro](https://sportmicro.com) sports data in real applications. It provides a clean, production-style fixtures tracker for the Rugby Six Nations league. 

## Features
- Fetch data from Sportmicro
- Responsive developer-friendly interface
- Filtering and search where applicable
- Loading states
- Empty states
- API error handling
- Environment-based configuration
- Reusable data access layer
- Upcoming fixtures
- Schedule browsing
- Date filtering

## Prerequisites
- Node.js (latest LTS version)
- npm or yarn package manager
- A Sportmicro API key

## Installation
1. Clone the repository:
   ```bash
   git clone https://github.com/<your_github_username>/six-nations-fixtures-tracker-sportmicro.git
   cd six-nations-fixtures-tracker-sportmicro
   ```
2. Navigate into the project directory:
   ```bash
   cd six-nations-fixtures-tracker-sportmicro
   ```
3. Install dependencies:
   ```bash
   npm install
   ```

## Environment Variables
Create a `.env` file in the root directory and add the following:
```
SPORTMICRO_API_KEY=your_api_key_here
```

## Run the Application
- Start the development server:
  ```bash
  npm run dev
  ```
- Visit `http://localhost:3000` to view the application.

## Build the Application
To create a production build, run:
```bash
npm run build
```

## Testing
To run tests, use:
```bash
npm test
```

## Project Structure
```
├── src
│   ├── components
│   ├── pages
│   ├── styles
│   ├── services
│   └── utils
├── public
├── .env.example
├── .gitignore
├── README.md
└── package.json
```

## Contributing
Contributions are welcome! Please open an issue or submit a pull request.

## License
This project is licensed under the MIT License. See the [LICENSE](LICENSE) file for details.

## Powered by Sportmicro
This project uses Sportmicro as the sports data provider for six nations fixtures tracker. [Get a Sportmicro API key at https://sportmicro.com](https://sportmicro.com).