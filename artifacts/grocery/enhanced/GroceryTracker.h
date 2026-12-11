#ifndef GROCERY_TRACKER_H
#define GROCERY_TRACKER_H
#include <algorithm>
#include <cctype>
#include <fstream>
#include <stdexcept>
#include <string>
#include <unordered_map>
#include <utility>
#include <vector>

class GroceryTracker {
    std::unordered_map<std::string, int> counts_;
    static std::string normalize(std::string value) {
        auto nonspace = [](unsigned char c) { return !std::isspace(c); };
        value.erase(value.begin(), std::find_if(value.begin(), value.end(), nonspace));
        value.erase(std::find_if(value.rbegin(), value.rend(), nonspace).base(), value.end());
        std::transform(value.begin(), value.end(), value.begin(),
                       [](unsigned char c) { return static_cast<char>(std::tolower(c)); });
        return value;
    }
public:
    explicit GroceryTracker(const std::string& path) {
        std::ifstream file(path);
        if (!file) throw std::runtime_error("Cannot open input file: " + path);
        std::string item;
        while (std::getline(file, item)) {
            item = normalize(item);
            if (!item.empty()) ++counts_[item];
        }
        if (file.bad()) throw std::runtime_error("Error reading input file: " + path);
    }
    int frequency(const std::string& item) const {
        auto it = counts_.find(normalize(item));
        return it == counts_.end() ? 0 : it->second;
    }
    std::vector<std::pair<std::string, int>> alphabetical() const {
        std::vector<std::pair<std::string, int>> result(counts_.begin(), counts_.end());
        std::sort(result.begin(), result.end());
        return result;
    }
    std::vector<std::pair<std::string, int>> ranked() const {
        auto result = alphabetical();
        std::sort(result.begin(), result.end(), [](const auto& a, const auto& b) {
            return a.second != b.second ? a.second > b.second : a.first < b.first;
        });
        return result;
    }
    void saveBackup(const std::string& path) const {
        std::ofstream out(path);
        if (!out) throw std::runtime_error("Cannot write backup: " + path);
        for (const auto& item : alphabetical()) out << item.first << ' ' << item.second << '\n';
        if (!out) throw std::runtime_error("Error writing backup: " + path);
    }
    std::size_t uniqueItems() const { return counts_.size(); }
};
#endif
