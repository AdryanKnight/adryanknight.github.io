#include <iostream>
#include <fstream>
#include <map>
#include <string>
#include <iomanip>

using namespace std;

// Class for item frequency tracking
class GroceryTracker {
private:
    map<string, int> itemFrequency;

public:
    // Constructor reads input file and builds the frequency map
    GroceryTracker(const string& inputFile) {
        ifstream inFile(inputFile);
        string item;

        if (!inFile) {
            cerr << "Error opening input file." << endl;
            exit(1);
        }

        while (inFile >> item) {
            ++itemFrequency[item];
        }

        inFile.close();
        saveFrequencyData("frequency.dat");
    }

    // Save frequency data to a backup file
    void saveFrequencyData(const string& filename) {
        ofstream outFile(filename);

        for (const auto& pair : itemFrequency) {
            outFile << pair.first << " " << pair.second << endl;
        }

        outFile.close();
    }

    // Returns the frequency of a specific item
    int getItemFrequency(const string& item) const {
        auto it = itemFrequency.find(item);
        return (it != itemFrequency.end()) ? it->second : 0;
    }

    // Prints all items with their frequencies
    void printFrequencies() const {
        for (const auto& pair : itemFrequency) {
            cout << pair.first << " " << pair.second << endl;
        }
    }

    // Prints histogram of item frequencies
    void printHistogram() const {
        for (const auto& pair : itemFrequency) {
            cout << setw(12) << left << pair.first << " ";
            for (int i = 0; i < pair.second; ++i) {
                cout << "*";
            }
            cout << endl;
        }
    }
};

// Display menu
void displayMenu() {
    cout << "\nCorner Grocer Item Tracker" << endl;
    cout << "1. Search for item frequency" << endl;
    cout << "2. Print all items with frequency" << endl;
    cout << "3. Print histogram of all items" << endl;
    cout << "4. Exit" << endl;
    cout << "Enter your choice: ";
}

int main() {
    GroceryTracker tracker("CS210_Project_Three_Input_File.txt");
    int choice;
    string searchItem;

    do {
        displayMenu();
        cin >> choice;

        switch (choice) {
        case 1:
            cout << "Enter item to search: ";
            cin >> searchItem;
            cout << searchItem << " was purchased " << tracker.getItemFrequency(searchItem) << " times." << endl;
            break;
        case 2:
            tracker.printFrequencies();
            break;
        case 3:
            tracker.printHistogram();
            break;
        case 4:
            cout << "Exiting program." << endl;
            break;
        default:
            cout << "Invalid option. Please try again." << endl;
        }
    } while (choice != 4);

    return 0;
}