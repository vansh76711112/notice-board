import { prisma } from "../../../lib/prisma";

export default async function handler(req, res) {
  const id = Number(req.query.id);

  if (req.method === "GET") {
    const notice = await prisma.notice.findUnique({
      where: { id },
    });

    return res.status(200).json(notice);
  }

  if (req.method === "PUT") {
    const {
      title,
      body,
      category,
      priority,
      publishDate,
      image,
    } = req.body;

    const updated = await prisma.notice.update({
      where: { id },
      data: {
        title,
        body,
        category,
        priority,
        publishDate: new Date(publishDate),
        image,
      },
    });

    return res.status(200).json(updated);
  }

  if (req.method === "DELETE") {
    await prisma.notice.delete({
      where: { id },
    });

    return res.status(204).end();
  }

  res.status(405).end();
}