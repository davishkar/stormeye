import React from "react";

const About = () => {
  return (
    <div className="min-h-screen bg-gray-100 dark:bg-gray-900 text-gray-900 dark:text-gray-100">
      <main className="container mx-auto p-4">
        <h1 className="text-4xl font-bold text-center mb-8">About</h1>
        <div className="max-w-2xl mx-auto">
          <p className="text-lg mb-4">
            This is a modern weather application built with React, Tailwind CSS,
            and Firebase. It provides real-time weather data for any city in the
            world.
          </p>
          <p className="text-lg mb-4">
            The app is designed to be fast, responsive, and easy to use. It
            features a clean and modern user interface, with a focus on
            simplicity and usability.
          </p>
          <p className="text-lg">
            The source code is available on GitHub. Feel free to contribute to
            the project and make it even better.
          </p>
        </div>
      </main>
    </div>
  );
};

export default About;