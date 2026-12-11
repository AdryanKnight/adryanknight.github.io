#include "GroceryTracker.h"
#include <iomanip>
#include <iostream>
#include <string>

void showItems(const std::vector<std::pair<std::string, int>>& items, bool histogram = false) {
    for (const auto& entry : items) {
        std::cout << std::left << std::setw(16) << entry.first << ' ';
        if (histogram) std::cout << std::string(static_cast<std::size_t>(entry.second), '*');
        else std::cout << entry.second;
        std::cout << '\n';
    }
}

int main(int argc, char* argv[]) {
    const std::string input = argc > 1 ? argv[1] : "CS210_Project_Three_Input_File.txt";
    try {
        GroceryTracker tracker(input);
        tracker.saveBackup("frequency.dat");
        std::string choice;
        while (true) {
            std::cout << "\nCorner Grocer Item Tracker (" << tracker.uniqueItems() << " unique items)\n"
                      << "1. Search for item frequency\n2. Print all items alphabetically\n"
                      << "3. Print histogram\n4. Rank items by frequency\n5. Exit\nEnter your choice: ";
            if (!std::getline(std::cin, choice)) break;
            if (choice == "1") {
                std::cout << "Enter item to search: ";
                std::string item;
                if (!std::getline(std::cin, item)) break;
                if (item.find_first_not_of(" \t\r\n") == std::string::npos) {
                    std::cout << "Please enter a nonempty item name.\n";
                    continue;
                }
                std::cout << item << " was purchased " << tracker.frequency(item) << " times.\n";
            } else if (choice == "2") showItems(tracker.alphabetical());
            else if (choice == "3") showItems(tracker.alphabetical(), true);
            else if (choice == "4") showItems(tracker.ranked());
            else if (choice == "5") { std::cout << "Exiting program.\n"; break; }
            else std::cout << "Invalid option. Enter a number from 1 to 5.\n";
        }
    } catch (const std::exception& ex) {
        std::cerr << "Error: " << ex.what() << '\n';
        return 1;
    }
    return 0;
}
