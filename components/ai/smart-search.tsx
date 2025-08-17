"use client"

import type React from "react"

import { useState, useEffect, useRef } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { aiService, type SearchSuggestion } from "@/lib/ai-service"
import { Search, Sparkles, TrendingUp, Package, Tag } from "lucide-react"

interface SmartSearchProps {
  onSearch?: (query: string, results: any[]) => void
  placeholder?: string
  className?: string
}

export function SmartSearch({ onSearch, placeholder = "Search with AI...", className }: SmartSearchProps) {
  const [query, setQuery] = useState("")
  const [suggestions, setSuggestions] = useState<SearchSuggestion[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [showSuggestions, setShowSuggestions] = useState(false)
  const [searchResults, setSearchResults] = useState<any[]>([])
  const inputRef = useRef<HTMLInputElement>(null)
  const suggestionsRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        suggestionsRef.current &&
        !suggestionsRef.current.contains(event.target as Node) &&
        !inputRef.current?.contains(event.target as Node)
      ) {
        setShowSuggestions(false)
      }
    }

    document.addEventListener("mousedown", handleClickOutside)
    return () => document.removeEventListener("mousedown", handleClickOutside)
  }, [])

  useEffect(() => {
    const debounceTimer = setTimeout(() => {
      if (query.length > 1) {
        loadSuggestions()
      } else {
        setSuggestions([])
        setShowSuggestions(false)
      }
    }, 300)

    return () => clearTimeout(debounceTimer)
  }, [query])

  const loadSuggestions = async () => {
    try {
      const suggestions = await aiService.getSearchSuggestions(query)
      setSuggestions(suggestions)
      setShowSuggestions(suggestions.length > 0)
    } catch (error) {
      console.error("Failed to load suggestions:", error)
    }
  }

  const handleSearch = async (searchQuery: string = query) => {
    if (!searchQuery.trim()) return

    setIsLoading(true)
    setShowSuggestions(false)

    try {
      const results = await aiService.performSmartSearch(searchQuery)
      setSearchResults(results)
      onSearch?.(searchQuery, results)
    } catch (error) {
      console.error("Search failed:", error)
    } finally {
      setIsLoading(false)
    }
  }

  const handleSuggestionClick = (suggestion: SearchSuggestion) => {
    setQuery(suggestion.query)
    handleSearch(suggestion.query)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    handleSearch()
  }

  const getTypeIcon = (type: SearchSuggestion["type"]) => {
    switch (type) {
      case "product":
        return <Package className="h-3 w-3" />
      case "category":
        return <Tag className="h-3 w-3" />
      case "brand":
        return <TrendingUp className="h-3 w-3" />
      default:
        return <Search className="h-3 w-3" />
    }
  }

  const getTypeColor = (type: SearchSuggestion["type"]) => {
    switch (type) {
      case "product":
        return "bg-blue-100 text-blue-700"
      case "category":
        return "bg-green-100 text-green-700"
      case "brand":
        return "bg-purple-100 text-purple-700"
      default:
        return "bg-gray-100 text-gray-700"
    }
  }

  return (
    <div className={`relative ${className}`}>
      <form onSubmit={handleSubmit} className="relative">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onFocus={() => suggestions.length > 0 && setShowSuggestions(true)}
            placeholder={placeholder}
            className="pl-10 pr-12"
          />
          <div className="absolute right-2 top-1/2 transform -translate-y-1/2">
            <Sparkles className="h-4 w-4 text-primary" />
          </div>
        </div>

        <Button
          type="submit"
          className="absolute right-1 top-1/2 transform -translate-y-1/2 h-8"
          size="sm"
          disabled={isLoading || !query.trim()}
        >
          {isLoading ? (
            <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
          ) : (
            <Search className="h-4 w-4" />
          )}
        </Button>
      </form>

      {/* Suggestions Dropdown */}
      {showSuggestions && suggestions.length > 0 && (
        <Card ref={suggestionsRef} className="absolute top-full left-0 right-0 mt-1 z-50 shadow-lg">
          <CardContent className="p-2">
            <div className="space-y-1">
              {suggestions.map((suggestion, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-2 hover:bg-muted rounded-md cursor-pointer transition-colors"
                  onClick={() => handleSuggestionClick(suggestion)}
                >
                  <div className="flex items-center gap-2">
                    <Badge variant="outline" className={`text-xs ${getTypeColor(suggestion.type)}`}>
                      {getTypeIcon(suggestion.type)}
                      {suggestion.type}
                    </Badge>
                    <span className="text-sm">{suggestion.query}</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs text-muted-foreground">
                    <span>{suggestion.count} results</span>
                    <Badge variant="outline" className="text-xs">
                      {Math.round(suggestion.confidence * 100)}%
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Search Results Preview */}
      {searchResults.length > 0 && (
        <Card className="absolute top-full left-0 right-0 mt-1 z-40 shadow-lg max-h-96 overflow-y-auto">
          <CardContent className="p-4">
            <div className="flex items-center gap-2 mb-3">
              <Sparkles className="h-4 w-4 text-primary" />
              <span className="font-medium">AI Search Results</span>
              <Badge variant="outline">{searchResults.length} found</Badge>
            </div>

            <div className="space-y-3">
              {searchResults.slice(0, 5).map((result, index) => (
                <div key={index} className="flex gap-3 p-2 hover:bg-muted rounded-md cursor-pointer">
                  <img
                    src={result.image || "/placeholder.svg"}
                    alt={result.title}
                    className="w-12 h-12 object-cover rounded"
                  />
                  <div className="flex-1 min-w-0">
                    <h4 className="font-medium text-sm line-clamp-1">{result.title}</h4>
                    <p className="text-xs text-muted-foreground line-clamp-2">{result.description}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-sm font-medium text-primary">${result.price}</span>
                      <Badge variant="outline" className="text-xs">
                        {Math.round(result.relevanceScore * 100)}% match
                      </Badge>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {searchResults.length > 5 && (
              <div className="text-center mt-3">
                <Button variant="outline" size="sm">
                  View All {searchResults.length} Results
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  )
}
