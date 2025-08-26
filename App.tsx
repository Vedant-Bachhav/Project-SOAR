import React, { useState, useEffect } from 'react';
import { ResearchUniverse } from './components/ResearchUniverse';
import { generateMockData } from './services/mockData';
import type { Server, Category } from './types';

/*
  HOW TO CONNECT TO GOOGLE SHEETS API:
  
  To replace the mock data with live data from Google Sheets, you would follow these steps:

  1.  **Set up Google Sheets API:**
      - Create a new project in the Google Cloud Console (console.cloud.google.com).
      - Enable the "Google Sheets API".
      - Create API credentials (an API key is simplest for public, read-only sheets).
      - Make your Google Sheet public ("Anyone with the link can view").

  2.  **Fetch Data in React:**
      - You would modify this `App.tsx` component.
      - Use the `useEffect` hook to fetch the data when the component mounts.
      - The URL to fetch from the Google Sheets API looks like this:
        `https://sheets.googleapis.com/v4/spreadsheets/{YOUR_SHEET_ID}/values/{YOUR_RANGE}?key={YOUR_API_KEY}`
        - Replace `{YOUR_SHEET_ID}`, `{YOUR_RANGE}` (e.g., 'Sheet1!A2:G'), and `{YOUR_API_KEY}`.

  3.  **Example Code Snippet (to replace `generateMockData`):**

      ```tsx
      import React, { useState, useEffect } from 'react';
      // ... other imports

      const App: React.FC = () => {
        const [data, setData] = useState<{ servers: Server[], categories: Category[] } | null>(null);
        const [isLoading, setIsLoading] = useState(true);
        const [error, setError] = useState<string | null>(null);

        useEffect(() => {
          const fetchData = async () => {
            try {
              const SHEET_ID = 'YOUR_SHEET_ID';
              const API_KEY = 'YOUR_API_KEY';
              const RANGE = 'Servers!A2:G'; // Example range
              const response = await fetch(`https://sheets.googleapis.com/v4/spreadsheets/${SHEET_ID}/values/${RANGE}?key=${API_KEY}`);
              if (!response.ok) {
                throw new Error('Failed to fetch data from Google Sheets.');
              }
              const result = await response.json();
              const rows = result.values || [];

              // **IMPORTANT**: You need to parse the `rows` array into the `servers` and `categories` structure.
              // This logic depends entirely on your sheet's column order.
              // Example assuming columns are: Name, Description, Ranking, Member Count, Category, isExpert, isActive
              const servers: Server[] = rows.map((row: any[], index: number) => ({
                id: `server-${index}`,
                name: row[0],
                description: row[1],
                ranking: parseInt(row[2], 10),
                memberCount: parseInt(row[3], 10),
                category: row[4],
                isExpert: row[5] === 'TRUE',
                isActive: row[6] === 'TRUE',
              }));

              // Derive categories from servers
              const categoryMap = new Map<string, number>();
              servers.forEach(server => {
                const count = categoryMap.get(server.category) || 0;
                categoryMap.set(server.category, count + server.memberCount);
              });
              const categories: Category[] = Array.from(categoryMap.entries()).map(([name, memberCount], index) => ({
                id: `category-${index}`,
                name,
                memberCount,
              }));

              setData({ servers, categories });
            } catch (err) {
              setError(err instanceof Error ? err.message : 'An unknown error occurred.');
            } finally {
              setIsLoading(false);
            }
          };

          fetchData();
        }, []); // Empty array means this runs once on mount

        // ... then render loading/error/visualization states ...
      };
      ```
*/

const App: React.FC = () => {
  const [data, setData] = useState<{ servers: Server[]; categories: Category[] } | null>(null);

  useEffect(() => {
    setData(generateMockData());
  }, []);

  return (
    <div className="relative w-screen h-screen overflow-hidden">
      {data ? (
        <ResearchUniverse data={data} />
      ) : (
        <div className="flex items-center justify-center w-full h-full text-white">
          Loading Universe...
        </div>
      )}
    </div>
  );
};

export default App;