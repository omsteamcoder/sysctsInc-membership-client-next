
"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Bookmark, BookmarkCheck } from "lucide-react"
import { toast } from "sonner"

interface BookmarkButtonProps {
  postId: string
}

export function BookmarkButton({ postId }: BookmarkButtonProps) {
  const [isBookmarked, setIsBookmarked] = useState(false)

  useEffect(() => {
    // Check localStorage for saved bookmarks
    const savedBookmarks = JSON.parse(localStorage.getItem("bookmarks") || "[]")
    setIsBookmarked(savedBookmarks.includes(postId))
  }, [postId])

  const toggleBookmark = () => {
    const savedBookmarks = JSON.parse(localStorage.getItem("bookmarks") || "[]")
    
    if (isBookmarked) {
      const newBookmarks = savedBookmarks.filter((id: string) => id !== postId)
      localStorage.setItem("bookmarks", JSON.stringify(newBookmarks))
      setIsBookmarked(false)
      toast.info("Removed from bookmarks")
    } else {
      const newBookmarks = [...savedBookmarks, postId]
      localStorage.setItem("bookmarks", JSON.stringify(newBookmarks))
      setIsBookmarked(true)
      toast.success("Added to bookmarks")
    }
  }

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={toggleBookmark}
      className="gap-2"
    >
      {isBookmarked ? (
        <>
          <BookmarkCheck className="h-4 w-4" />
          Saved
        </>
      ) : (
        <>
          <Bookmark className="h-4 w-4" />
          Save
        </>
      )}
    </Button>
  )
}
