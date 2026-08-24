import type { QuestionAttachmentsRepository } from '@/domain/forum/application/repositories/question-attachments-repository'
import type { QuestionAttachment } from '@/domain/forum/enterprise/entities/question-attachment'


export class InMemoryQuestionAttachmentsRepository implements QuestionAttachmentsRepository {

  public items: QuestionAttachment[] = []

  async findById(id: string){
    const questionAttachment = this.items.find(item => item.id.toString() === id)

    if (!questionAttachment) {
      return null
    }

    return questionAttachment
  }

  async findManyByQuestionId( questionId: string) {
    const questionAttachments = this.items
      .filter(item => item.questionId.toString() === questionId )
  
    return questionAttachments
  }   

  async deleteManyByQuestionId(questionId: string) {
    const questionAttachments = this.items
      .filter(item => item.questionId.toString() !== questionId )

    this.items = questionAttachments
  }
 
}