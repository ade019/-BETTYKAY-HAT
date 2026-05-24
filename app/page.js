'use client';

import { motion } from 'framer-motion';
import { ShoppingBag } from 'lucide-react';

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-gray-50">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center"
      >
        <div className="flex justify-center mb-4">
          <ShoppingBag size={64} className="text-blue-600" />
        </div>
        <h1 className="text-4xl font-bold text-gray-900 mb-2">Welcome to Hat Store</h1>
        <p className="text-lg text-gray-600">Discover our exclusive collection of premium hats.</p>
      </motion.div>
    </div>
  );
}
