#include "GroceryTracker.h"
#include <cassert>
#include <fstream>
#include <iostream>
int main() {
    const std::string path = "test_input.txt";
    { std::ofstream out(path); out << "Apple\napple\n BANANA \n\nbanana\nCarrot\n"; }
    GroceryTracker t(path);
    assert(t.frequency(" APPLE ") == 2);
    assert(t.frequency("Banana") == 2);
    assert(t.frequency("missing") == 0);
    assert(t.uniqueItems() == 3);
    auto ranked = t.ranked();
    assert(ranked.size() == 3 && ranked[0].first == "apple" && ranked[1].first == "banana" && ranked[2].first == "carrot");
    auto alphabetical = t.alphabetical();
    assert(alphabetical[0].first == "apple" && alphabetical[2].first == "carrot");
    t.saveBackup("test_backup.dat");
    { std::ifstream in("test_backup.dat"); std::string line; std::getline(in, line); assert(line == "apple 2"); }
    bool threw = false;
    try { GroceryTracker missing("file_that_does_not_exist_499.txt"); } catch (const std::runtime_error&) { threw = true; }
    assert(threw);
    std::remove(path.c_str()); std::remove("test_backup.dat");
    std::cout << "All 9 test assertions passed.\n";
}
