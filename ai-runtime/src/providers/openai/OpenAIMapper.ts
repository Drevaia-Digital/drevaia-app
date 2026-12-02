/**
 * DREVAIA AI Runtime
 * OpenAI Mapper
 */

import type { ChatMessage } from "../../contracts/ChatMessage";

export class OpenAIMapper {

  static toMessages(
    messages: ChatMessage[]
  ) {

    return messages.map(message => ({
      role: message.role,
      content: message.content,
      name: message.name,
    }));

  }

}