import { DomainEvents } from '@/core/events/domain-events'
import type { EventHandler } from '@/core/events/event-handler'
import type { SendNotificationUseCase } from '../use-cases/send-notification'
import type { AnswersRepository } from '@/domain/forum/application/repositories/answers-repository'
import { AnswerCommentCreatedEvent } from '@/domain/forum/enterprise/events/answer-comment-created-event'

export class OnAnswerCommentCreated implements EventHandler {
  constructor(
    private answersRepository: AnswersRepository,
    private sendNotification: SendNotificationUseCase,
  ) {
    this.setupSubscriptions()
  }

  setupSubscriptions(): void {
    DomainEvents.register(
      this.sendNewAnswerCommentNotification.bind(this),
      AnswerCommentCreatedEvent.name)
  }

  private async sendNewAnswerCommentNotification({comment} : AnswerCommentCreatedEvent) {
    const answer = await this.answersRepository.findById(
      comment.answerId.toString(),
    )

    if(answer) {
      await this.sendNotification.execute({
        recipientId: answer.authorId.toString(),
        title: `Novo Comentário em "${answer.content.substring(0,40).concat('...')}"`,
        content: comment.content,
      })
    } 
  }
}