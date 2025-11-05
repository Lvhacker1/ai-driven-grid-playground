import Link from 'next/link';

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center p-4 sm:p-8 bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-gray-900 dark:to-gray-800">
      <div className="max-w-4xl mx-auto text-center space-y-6 sm:space-y-8">
        <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 dark:text-white px-2">
          CSS Grid Playground
        </h1>

        <p className="text-lg sm:text-xl md:text-2xl text-gray-700 dark:text-gray-300 px-2">
          Visually experiment with CSS Grid properties and get generated code instantly
        </p>

        <div className="bg-white dark:bg-gray-800 rounded-lg p-4 sm:p-6 md:p-8 shadow-xl space-y-4 sm:space-y-6">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-white">
            What is CSS Grid?
          </h2>

          <div className="text-left space-y-4 text-gray-700 dark:text-gray-300">
            <p>
              CSS Grid is a powerful layout system that allows you to create 2-dimensional layouts
              with rows and columns. It's perfect for building complex page layouts.
            </p>

            <div className="grid md:grid-cols-2 gap-6 mt-6">
              <div className="bg-blue-50 dark:bg-gray-700 p-6 rounded-lg">
                <h3 className="font-semibold text-blue-900 dark:text-blue-300 mb-2">
                  CSS Grid (2D)
                </h3>
                <p className="text-sm">
                  Handles both rows and columns simultaneously. Perfect for page layouts
                  and complex interfaces.
                </p>
              </div>

              <div className="bg-purple-50 dark:bg-gray-700 p-6 rounded-lg">
                <h3 className="font-semibold text-purple-900 dark:text-purple-300 mb-2">
                  Flexbox (1D)
                </h3>
                <p className="text-sm">
                  Handles either row or column. Good for components and
                  simpler layouts.
                </p>
              </div>
            </div>
          </div>
        </div>

        <Link
          href="/playground"
          className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-semibold px-8 py-4 rounded-lg text-lg transition-colors shadow-lg hover:shadow-xl"
        >
          Launch Playground
        </Link>

        <div className="text-sm text-gray-600 dark:text-gray-400 mt-8">
          <p>Generates both vanilla CSS and Tailwind CSS classes</p>
        </div>
      </div>
    </main>
  );
}
