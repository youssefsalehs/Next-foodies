import sql from 'better-sqlite3';
import fs from 'node:fs';
import slugify from 'slugify';
import xss from 'xss';
const db = sql('meals.db');
export async function getMeals() {
  await new Promise((resolve) => setTimeout(resolve, 2000));
  //   throw new Error('fetching meals failed.');
  return db.prepare('SELECT * FROM MEALS').all(); // .all() used for fetching // .run() insert or update
}

export async function getMeal(slug) {
  await new Promise((resolve) => setTimeout(resolve, 2000));
  //   throw new Error('fetching meals failed.');
  return db.prepare('SELECT * FROM MEALS where slug = ?').get(slug);
}

export async function saveMeal(meal) {
  meal.slug = slugify(meal.title, { lower: true });
  meal.instructions = xss(meal.instructions);
  const extension = meal.image.name.split('.').pop();
  const fileName = `${meal.slug}.${extension}`;
  const stream = fs.createWriteStream(`public/images/${fileName}`);
  const bufferedImg = await meal.image.arrayBuffer();
  stream.write(Buffer.from(bufferedImg), (error) => {
    if (error) {
      throw new Error('Saving image failed');
    }
  });
  meal.image = `/images/${fileName}`;
  db.prepare(
    `
    insert into meals (title,summary,instructions,image,creator,creator_email,slug)
    values (@title,@summary,@instructions,@image,@creator,@creator_email,@slug)
    `,
  ).run(meal);
}
