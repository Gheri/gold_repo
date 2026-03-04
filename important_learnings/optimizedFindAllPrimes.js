/** 
# Python code​​​​​​‌‌‌‌​​‌‌​‌‌‌​​‌‌‌‌​‌​‌‌​​ below
# Use print("messages...") to debug your solution.

def allPrimesUpTo(num):
    myList = []
    # Your code goes here.
    for number in range(2, num):
        for factor in range(2, int(number ** 0.5) + 1):
            if factor in myList and number % factor == 0:
                break
        else:
            myList.append(number)
    
    return myList
*/