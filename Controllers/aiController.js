const { generateText } = require("ai");
const catchAsync = require("../utils/catchAsync");
const AppError = require("../utils/AppError");
const { z } = require("zod");

exports.generateText = catchAsync(async (req, res, next) => {
  const { prompt } = req.body;
  const result = await generateText({
    model: "gpt-4o-mini",
    prompt,
    schema: z
      .string()
      .describe(
        `generate a Description for a movie based on the title and genre ${prompt}`,
      ),
  });
  res.status(200).json({ status: "success", data: result.text });
});
