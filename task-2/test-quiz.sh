#!/bin/bash
# Test runner for the quiz with mock data and simulated answers

# Use all correct answers (1 2 3 2 2 2 3 3 3 2) to test a perfect score
echo "Testing quiz with mock data and simulated input (all correct answers)..."
echo ""

# Simulate input: 10 correct answers (options vary per question)
{
  echo "3"  # Q1: Paris (option 3)
  echo "2"  # Q2: Mars (option 2)
  echo "4"  # Q3: Pacific (option 4)
  echo "3"  # Q4: China (option 3)
  echo "2"  # Q5: Tokyo (option 2)
  echo "2"  # Q6: Nile (option 2)
  echo "3"  # Q7: 7 continents (option 3)
  echo "3"  # Q8: Canberra (option 3)
  echo "3"  # Q9: Vatican City (option 3)
  echo "2"  # Q10: Brasília (option 2)
} | USE_MOCK=true node index.js

echo ""
echo "Test completed!"
