/**
 * Every executable workflow inside DREVAIA Runtime.
 */

export const Workflow = {
  CREATE_EDITORIAL_EDITION: "create-editorial-edition",

  LOCALIZE_EDITION: "localize-edition",

  GENERATE_PUBLICATION_SUITE: "generate-publication-suite",

  GENERATE_IMAGES: "generate-images",

  PUBLISH_CONTENT: "publish-content",
} as const;

export type Workflow =
  (typeof Workflow)[keyof typeof Workflow];