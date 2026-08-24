import type { DomainEvent } from '@/core/events/domain-event'
import type { UniqueEntityID } from '@/core/entities/unique-entity-id'
import type { AnswerComment } from '../entities/answer-comment'

export class AnswerCommentCreatedEvent implements DomainEvent {
  public ocurredAt: Date
  public comment: AnswerComment

  constructor(comment: AnswerComment) {
    this.comment = comment
    this.ocurredAt = new Date()
  }

  getAggregateId(): UniqueEntityID {
    return this.comment.id
  }
}