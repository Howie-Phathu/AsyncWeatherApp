"use strict";
// Main index file - Demonstrates all three asynchronous programming styles
// This file showcases callbacks, promises, and async/await side by side
Object.defineProperty(exports, "__esModule", { value: true });
exports.demonstrateAllVersions = demonstrateAllVersions;
exports.runCallbackDemo = runCallbackDemo;
exports.runPromiseDemo = runPromiseDemo;
exports.runAsyncDemo = runAsyncDemo;
const callbackVersion_1 = require("./callbackVersion");
const promiseVersion_1 = require("./promiseVersion");
const asyncAwaitVersion_1 = require("./asyncAwaitVersion");
// Utility function to add delays between demonstrations
function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}
// Main demonstration function
async function demonstrateAllVersions() {
    console.log('🌟 ASYNC WEATHER & NEWS DASHBOARD - COMPREHENSIVE DEMO 🌟');
    console.log('='.repeat(80));
    console.log('This demonstration showcases three different approaches to asynchronous programming:');
    console.log('1. Callbacks (traditional Node.js style)');
    console.log('2. Promises (ES6+ style)');
    console.log('3. Async/Await (modern ES2017+ style)');
    console.log('='.repeat(80));
    try {
        // Demonstrate Callback Version
        console.log('\n🔥 DEMONSTRATION 1: CALLBACK VERSION');
        console.log('-'.repeat(50));
        await (0, callbackVersion_1.runCallbackVersion)();
        await delay(3000);
        // Demonstrate Promise Version
        console.log('\n🔥 DEMONSTRATION 2: PROMISE VERSION');
        console.log('-'.repeat(50));
        await (0, promiseVersion_1.runPromiseVersion)();
        await delay(3000);
        // Demonstrate Async/Await Version
        console.log('\n🔥 DEMONSTRATION 3: ASYNC/AWAIT VERSION');
        console.log('-'.repeat(50));
        await (0, asyncAwaitVersion_1.runAsyncAwaitVersion)();
        console.log('\n🎉 ALL DEMONSTRATIONS COMPLETED SUCCESSFULLY! 🎉');
        console.log('='.repeat(80));
        console.log('Key Takeaways:');
        console.log('• Callbacks: Traditional but can lead to "callback hell"');
        console.log('• Promises: Better error handling and chaining');
        console.log('• Async/Await: Most readable and maintainable');
        console.log('• All approaches can handle parallel execution');
        console.log('• Error handling is crucial in all approaches');
        console.log('='.repeat(80));
    }
    catch (error) {
        const errorMessage = error instanceof Error ? error.message : String(error);
        console.error('❌ Demonstration failed:', errorMessage);
    }
}
// Individual version runners for npm scripts
function runCallbackDemo() {
    console.log('🚀 Running Callback Version Only...');
    (0, callbackVersion_1.runCallbackVersion)();
}
function runPromiseDemo() {
    console.log('🚀 Running Promise Version Only...');
    (0, promiseVersion_1.runPromiseVersion)();
}
function runAsyncDemo() {
    console.log('🚀 Running Async/Await Version Only...');
    (0, asyncAwaitVersion_1.runAsyncAwaitVersion)();
}
// Run comprehensive demo if this file is executed directly
if (require.main === module) {
    demonstrateAllVersions();
}
//# sourceMappingURL=index.js.map