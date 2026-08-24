import type { DomainEvent } from '@/core/events/domain-event'
import type { UniqueEntityID } from '@/core/entities/unique-entity-id'
import type { QuestionComment } from '../entities/question-comment'

export class QuestionCommentCreatedEvent implements DomainEvent {
  public ocurredAt: Date
  public comment: QuestionComment

  constructor(comment: QuestionComment) {
    this.comment = comment
    this.ocurredAt = new Date()
  }

  getAggregateId(): UniqueEntityID {
    return this.comment.id
  }
}