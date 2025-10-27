# Package Sorter - Robotic Automation Factory

This solution implements a package sorting function for a robotic arm in a factory, classifying packages into STANDARD, SPECIAL, or REJECTED stacks based on their volume, dimensions, and mass.

## Problem Statement

Packages are sorted according to the following criteria:

### Bulky Packages
A package is considered **bulky** if:
- Volume (Width × Height × Length) ≥ 1,000,000 cm³, OR
- Any dimension (Width, Height, or Length) ≥ 150 cm

### Heavy Packages
A package is considered **heavy** if:
- Mass ≥ 20 kg

### Classification Rules

- **STANDARD**: Packages that are neither bulky nor heavy can be handled normally
- **SPECIAL**: Packages that are either heavy OR bulky (but not both) require special handling
- **REJECTED**: Packages that are both heavy AND bulky are rejected

## Implementation

The `sort()` function takes four parameters:
- `width` (cm): Width of the package
- `height` (cm): Height of the package
- `length` (cm): Length of the package
- `mass` (kg): Mass of the package

Returns: A string indicating the stack name ("STANDARD", "SPECIAL", or "REJECTED")

## Usage

```python
from package_sorter import sort

# Example 1: Standard package
result = sort(50, 30, 20, 10)  # Returns "STANDARD"

# Example 2: Bulky package (large volume)
result = sort(100, 100, 100, 10)  # Returns "SPECIAL"

# Example 3: Heavy package
result = sort(50, 50, 50, 25)  # Returns "SPECIAL"

# Example 4: Both heavy and bulky
result = sort(150, 150, 100, 30)  # Returns "REJECTED"
```

## Running the Code

Three implementations are available:

### 1. Browser Version (Recommended for Quick Testing)
Simply open `package_sorter.html` in any web browser. This provides an interactive UI where you can:
- Input package dimensions and mass
- Get instant classification results
- Run comprehensive test suite
- See visual feedback with color-coded results

### 2. JavaScript (Node.js)

```bash
node package_sorter.js
```

### 3. Python

```bash
python package_sorter.py
```

All implementations will:
1. Run all test cases to verify correctness
2. Display example outputs for different package types

**Test results:** All 14 tests pass successfully ✓

## Test Coverage

The implementation includes 14 comprehensive test cases covering:
- Standard packages (normal handling)
- Bulky packages (large volume or dimensions)
- Heavy packages
- Rejected packages (both heavy and bulky)
- Edge cases at threshold values
- Boundary conditions

## Algorithm Logic

```
1. Calculate volume = width × height × length
2. Check if bulky:
   - volume ≥ 1,000,000 OR any dimension ≥ 150
3. Check if heavy:
   - mass ≥ 20 kg
4. Classify:
   - IF both bulky AND heavy → REJECTED
   - ELSE IF bulky OR heavy → SPECIAL
   - ELSE → STANDARD
```

## Time Complexity

O(1) - The function performs a constant number of operations regardless of input size.

## Edge Cases Handled

- Threshold values (exactly at the limits)
- Just under/over threshold values
- Very small packages
- Zero dimensions
- Large packages that trigger multiple conditions

