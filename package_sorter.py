"""
Package Sorting Function for Robotic Automation Factory
Sorts packages based on volume, dimensions, and mass into STANDARD, SPECIAL, or REJECTED stacks.
"""

def sort(width, height, length, mass):
    """
    Sort packages based on volume and mass criteria.
    
    Args:
        width (float): Width in centimeters
        height (float): Height in centimeters
        length (float): Length in centimeters
        mass (float): Mass in kilograms
    
    Returns:
        str: The stack name ("STANDARD", "SPECIAL", or "REJECTED")
    """
    # Calculate volume
    volume = width * height * length
    
    # Check if package is bulky
    # Bulky condition: volume >= 1,000,000 cm³ OR any dimension >= 150 cm
    is_bulky = (volume >= 1000000) or (width >= 150) or (height >= 150) or (length >= 150)
    
    # Check if package is heavy
    # Heavy condition: mass >= 20 kg
    is_heavy = mass >= 20
    
    # Determine stack based on conditions
    if is_bulky and is_heavy:
        return "REJECTED"
    elif is_bulky or is_heavy:
        return "SPECIAL"
    else:
        return "STANDARD"


def test_sort():
    """Test cases for the sort function."""
    
    # Test Case 1: Standard package (small volume, light mass)
    assert sort(50, 30, 20, 10) == "STANDARD", "Test 1 failed: Should be STANDARD"
    
    # Test Case 2: Bulky due to large volume
    assert sort(100, 100, 100, 10) == "SPECIAL", "Test 2 failed: Should be SPECIAL (bulky)"
    
    # Test Case 3: Bulky due to large dimension
    assert sort(150, 50, 50, 10) == "SPECIAL", "Test 3 failed: Should be SPECIAL (bulky)"
    
    # Test Case 4: Heavy but not bulky
    assert sort(50, 50, 50, 20) == "SPECIAL", "Test 4 failed: Should be SPECIAL (heavy)"
    
    # Test Case 5: Heavy and bulky (rejected)
    assert sort(150, 150, 100, 25) == "REJECTED", "Test 5 failed: Should be REJECTED"
    
    # Test Case 6: Exactly at volume threshold
    assert sort(100, 100, 100, 10) == "SPECIAL", "Test 6 failed: Exactly 1,000,000 cm³ should be bulky"
    
    # Test Case 7: Exactly at dimension threshold (150 cm)
    assert sort(150, 50, 50, 10) == "SPECIAL", "Test 7 failed: Dimension of 150 cm should be bulky"
    
    # Test Case 8: Exactly at mass threshold (20 kg)
    assert sort(50, 50, 50, 20) == "SPECIAL", "Test 8 failed: Mass of 20 kg should be heavy"
    
    # Test Case 9: Just under volume threshold
    assert sort(99, 99, 99, 19) == "STANDARD", "Test 9 failed: Just under thresholds should be STANDARD"
    
    # Test Case 10: Just under dimension threshold
    assert sort(149, 50, 50, 19) == "STANDARD", "Test 10 failed: Just under 150 cm should not be bulky"
    
    # Test Case 11: Just under mass threshold
    assert sort(150, 150, 150, 19) == "SPECIAL", "Test 11 failed: Bulky but not heavy should be SPECIAL"
    
    # Test Case 12: Very large volume, heavy mass
    assert sort(200, 200, 200, 30) == "REJECTED", "Test 12 failed: Large and heavy should be REJECTED"
    
    # Test Case 13: Edge case - zero dimensions
    assert sort(0, 50, 50, 10) == "STANDARD", "Test 13 failed: Zero dimension should still work"
    
    # Test Case 14: Edge case - very small package
    assert sort(1, 1, 1, 0.1) == "STANDARD", "Test 14 failed: Very small package should be STANDARD"
    
    print("All tests passed! ✓")


if __name__ == "__main__":
    test_sort()
    print("\nExample usages:")
    print(f"Package (50×50×50, 10kg): {sort(50, 50, 50, 10)}")
    print(f"Package (100×100×100, 10kg): {sort(100, 100, 100, 10)}")
    print(f"Package (150×50×50, 10kg): {sort(150, 50, 50, 10)}")
    print(f"Package (50×50×50, 20kg): {sort(50, 50, 50, 20)}")
    print(f"Package (150×150×100, 25kg): {sort(150, 150, 100, 25)}")

