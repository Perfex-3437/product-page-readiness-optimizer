export type Category = 'apparel' | 'electronics' | 'skincare';
export const categoryKeywords: Record<Category,string[]> = {
  apparel:['material','fabric','size','fit','measurements','care','sizing chart'],
  electronics:['compatibility','dimensions','weight','battery','wattage','capacity','warranty','what\'s in the box'],
  skincare:['ingredients','skin type','volume','usage','expiry','cruelty-free','patch test']
};
export const points = [10,8,10,15,10,10,15,5,5,5,5,2];
export const checkNames = ['Title quality','Meta description','Description depth','Core category specs','Specs or size chart','FAQ or buyer objections','Product JSON-LD','Review or rating schema','Image alt text','Shipping and returns','AI-parsable factual blocks','Social and price clarity'];
