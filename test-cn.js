// Test the cn utility function
function cn(...inputs) {
  return inputs.filter(Boolean).join(' ');
}

// Test cases
console.log('Testing cn utility:');
console.log('1. Basic usage:', cn('w-4', 'h-4', 'animate-spin')); // Expected: "w-4 h-4 animate-spin"
console.log('2. With undefined:', cn('w-4', undefined, 'h-4')); // Expected: "w-4 h-4"
console.log('3. With null:', cn('w-4', null, 'h-4')); // Expected: "w-4 h-4"
console.log('4. With false:', cn('w-4', false, 'h-4')); // Expected: "w-4 h-4"
console.log('5. With empty string:', cn('w-4', '', 'h-4')); // Expected: "w-4 h-4"
console.log('6. All falsy:', cn(undefined, null, false, '')); // Expected: ""
console.log('7. Mixed:', cn('animate-spin', 'w-6', 'text-blue-600', undefined, 'extra-class')); // Expected: "animate-spin w-6 text-blue-600 extra-class"
