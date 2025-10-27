/**
 * Package Sorting Function for Robotic Automation Factory
 * Sorts packages based on volume, dimensions, and mass into STANDARD, SPECIAL, or REJECTED stacks.
 */

/**
 * Sort packages based on volume and mass criteria.
 * 
 * @param {number} width - Width in centimeters
 * @param {number} height - Height in centimeters
 * @param {number} length - Length in centimeters
 * @param {number} mass - Mass in kilograms
 * @returns {string} The stack name ("STANDARD", "SPECIAL", or "REJECTED")
 */
function sort(width, height, length, mass) {
    // Calculate volume
    const volume = width * height * length;
    
    // Check if package is bulky
    // Bulky condition: volume >= 1,000,000 cm³ OR any dimension >= 150 cm
    const isBulky = volume >= 1000000 || width >= 150 || height >= 150 || length >= 150;
    
    // Check if package is heavy
    // Heavy condition: mass >= 20 kg
    const isHeavy = mass >= 20;
    
    // Determine stack based on conditions
    if (isBulky && isHeavy) {
        return "REJECTED";
    } else if (isBulky || isHeavy) {
        return "SPECIAL";
    } else {
        return "STANDARD";
    }
}

/**
 * Test cases for the sort function
 */
function runTests() {
    const tests = [
        // Test Case 1: Standard package (small volume, light mass)
        { input: [50, 30, 20, 10], expected: "STANDARD", desc: "Standard package" },
        
        // Test Case 2: Bulky due to large volume
        { input: [100, 100, 100, 10], expected: "SPECIAL", desc: "Bulky (large volume)" },
        
        // Test Case 3: Bulky due to large dimension
        { input: [150, 50, 50, 10], expected: "SPECIAL", desc: "Bulky (dimension >= 150)" },
        
        // Test Case 4: Heavy but not bulky
        { input: [50, 50, 50, 20], expected: "SPECIAL", desc: "Heavy (mass >= 20)" },
        
        // Test Case 5: Heavy and bulky (rejected)
        { input: [150, 150, 100, 25], expected: "REJECTED", desc: "Rejected (bulky and heavy)" },
        
        // Test Case 6: Exactly at volume threshold
        { input: [100, 100, 100, 10], expected: "SPECIAL", desc: "Exactly 1,000,000 cm³" },
        
        // Test Case 7: Exactly at dimension threshold (150 cm)
        { input: [150, 50, 50, 10], expected: "SPECIAL", desc: "Dimension exactly 150 cm" },
        
        // Test Case 8: Exactly at mass threshold (20 kg)
        { input: [50, 50, 50, 20], expected: "SPECIAL", desc: "Mass exactly 20 kg" },
        
        // Test Case 9: Just under volume threshold
        { input: [99, 99, 99, 19], expected: "STANDARD", desc: "Just under thresholds" },
        
        // Test Case 10: Just under dimension threshold
        { input: [149, 50, 50, 19], expected: "STANDARD", desc: "Dimension just under 150" },
        
        // Test Case 11: Just under mass threshold
        { input: [150, 150, 150, 19], expected: "SPECIAL", desc: "Bulky but not heavy" },
        
        // Test Case 12: Very large volume, heavy mass
        { input: [200, 200, 200, 30], expected: "REJECTED", desc: "Large and heavy" },
        
        // Test Case 13: Edge case - small dimensions
        { input: [1, 1, 1, 0.1], expected: "STANDARD", desc: "Very small package" },
        
        // Test Case 14: Edge case - medium volume, heavy
        { input: [100, 50, 50, 25], expected: "SPECIAL", desc: "Heavy but not bulky" }
    ];
    
    let passed = 0;
    let failed = 0;
    
    console.log("Running tests...\n");
    
    tests.forEach((test, index) => {
        const result = sort(...test.input);
        const success = result === test.expected;
        
        if (success) {
            passed++;
            console.log(`✓ Test ${index + 1}: ${test.desc}`);
        } else {
            failed++;
            console.error(`✗ Test ${index + 1} FAILED: ${test.desc}`);
            console.error(`  Expected: ${test.expected}, Got: ${result}`);
            console.error(`  Input: ${test.input.join(', ')}`);
        }
    });
    
    console.log(`\n${passed}/${tests.length} tests passed`);
    
    if (failed === 0) {
        console.log("All tests passed! ✓");
    } else {
        console.error(`${failed} test(s) failed`);
        process.exit(1);
    }
}

// Run tests and show examples
if (require.main === module) {
    runTests();
    
    console.log("\n--- Example Outputs ---");
    console.log(`Package (50×50×50, 10kg): ${sort(50, 50, 50, 10)}`);
    console.log(`Package (100×100×100, 10kg): ${sort(100, 100, 100, 10)}`);
    console.log(`Package (150×50×50, 10kg): ${sort(150, 50, 50, 10)}`);
    console.log(`Package (50×50×50, 20kg): ${sort(50, 50, 50, 20)}`);
    console.log(`Package (150×150×100, 25kg): ${sort(150, 150, 100, 25)}`);
}

module.exports = { sort };

