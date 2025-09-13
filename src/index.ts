// Main index file - Demonstrates all three asynchronous programming styles
// This file showcases callbacks, promises, and async/await side by side

import { runCallbackVersion } from './callbackVersion';
import { runPromiseVersion } from './promiseVersion';
import { runAsyncAwaitVersion } from './asyncAwaitVersion';

// Utility function to add delays between demonstrations
function delay(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}

// Main demonstration function
async function demonstrateAllVersions(): Promise<void> {
  console.log('🌟 ASYNC WEATHER & NEWS DASHBOARD - COMPREHENSIVE DEMO 🌟');
  console.log('=' .repeat(80));
  console.log('This demonstration showcases three different approaches to asynchronous programming:');
  console.log('1. Callbacks (traditional Node.js style)');
  console.log('2. Promises (ES6+ style)');
  console.log('3. Async/Await (modern ES2017+ style)');
  console.log('=' .repeat(80));
  
  try {
    // Demonstrate Callback Version
    console.log('\n🔥 DEMONSTRATION 1: CALLBACK VERSION');
    console.log('-'.repeat(50));
    await runCallbackVersion();
    await delay(3000);
    
    // Demonstrate Promise Version
    console.log('\n🔥 DEMONSTRATION 2: PROMISE VERSION');
    console.log('-'.repeat(50));
    await runPromiseVersion();
    await delay(3000);
    
    // Demonstrate Async/Await Version
    console.log('\n🔥 DEMONSTRATION 3: ASYNC/AWAIT VERSION');
    console.log('-'.repeat(50));
    await runAsyncAwaitVersion();
    
    console.log('\n🎉 ALL DEMONSTRATIONS COMPLETED SUCCESSFULLY! 🎉');
    console.log('=' .repeat(80));
    console.log('Key Takeaways:');
    console.log('• Callbacks: Traditional but can lead to "callback hell"');
    console.log('• Promises: Better error handling and chaining');
    console.log('• Async/Await: Most readable and maintainable');
    console.log('• All approaches can handle parallel execution');
    console.log('• Error handling is crucial in all approaches');
    console.log('=' .repeat(80));
    
  } catch (error) {
    const errorMessage = error instanceof Error ? error.message : String(error);
    console.error('❌ Demonstration failed:', errorMessage);
  }
}

// Individual version runners for npm scripts
function runCallbackDemo(): void {
  console.log('🚀 Running Callback Version Only...');
  runCallbackVersion();
}

function runPromiseDemo(): void {
  console.log('🚀 Running Promise Version Only...');
  runPromiseVersion();
}

function runAsyncDemo(): void {
  console.log('🚀 Running Async/Await Version Only...');
  runAsyncAwaitVersion();
}

// Export functions for use in npm scripts
export {
  demonstrateAllVersions,
  runCallbackDemo,
  runPromiseDemo,
  runAsyncDemo
};

// Run comprehensive demo if this file is executed directly
if (require.main === module) {
  demonstrateAllVersions();
}
