import { prisma } from "../../../lib/prisma";

export default async function handler(req, res) {

  // GET: Fetch all notices
  if (req.method === "GET") {
    const notices = await prisma.notice.findMany({
      orderBy: [
        // Urgent notices should appear first
        {
          priority: "desc",
        },
        // Newer notices appear before older ones
        {
          publishDate: "desc",
        },
      ],
    });

    return res.status(200).json(notices);
  }

  // POST: Create a new notice
  if (req.method === "POST") {
    const {
      title,
      body,
      category,
      priority,
      publishDate,
      image,
    } = req.body;

    // Validate required fields
    if (
      !title?.trim() ||
      !body?.trim() ||
      !publishDate
    ) {
      return res.status(400).json({
        error: "Title, body and publish date are required",
      });
    }

    // Validate date format
    if (isNaN(new Date(publishDate))) {
      return res.status(400).json({
        error: "Invalid date",
      });
    }
console.log("publishDate:", publishDate);
console.log("type:", typeof publishDate);
    // Create notice in database
    const notice = await prisma.notice.create({
      data: {
        title,
        body,
        category,
        priority,
        publishDate: new Date(publishDate),
        image,
      },
    });

    return res.status(201).json(notice);
  }

  // Method not allowed
  res.status(405).end();
}