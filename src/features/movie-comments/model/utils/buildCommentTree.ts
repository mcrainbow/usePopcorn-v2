import type { Comment } from '../types'

export type CommentWithReplies = Comment & { replies: CommentWithReplies[] }

export function buildCommentTree(comments: Comment[]) {
  const mapById = new Map<number, CommentWithReplies>(
    comments.map((c) => [c.id, { ...c, replies: [] } as CommentWithReplies])
  )

  const roots: CommentWithReplies[] = []

  for (const comment of comments) {
    const node = mapById.get(comment.id)!

    if (comment.parent_id === null) {
      roots.push(node)
    } else {
      const parent = mapById.get(comment.parent_id)
      if (parent) {
        parent.replies.push(node)
      }
    }
  }

  return roots
}
