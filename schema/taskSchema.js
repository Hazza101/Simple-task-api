const { z } = require("zod");

const PostTaskSchema = z.object({
  title: z.string(),
  description: z.string(),
});

const PatchTaskSchema = z.object({
  title: z.string().optional(),
  description: z.string().optional(),
  status: z.boolean().optional(),
});

module.exports = {
  PatchTaskSchema,
  PostTaskSchema,
};
