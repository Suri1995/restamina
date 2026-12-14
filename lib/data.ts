export type Method = {
  n: string; nm: string; lv: string; u: number; f: number; rev?: number; sub: string; d: string;
  fl: string; fv: string; el: string; ev: string; bf: string; ex: string;
};

/** The six fasting methods. Edit this list to change the Methods, Compare, Quiz and search content. */
export const P: Method[] = [
{n:"16:8",nm:"Time-Restricted Eating",lv:"Beginner friendly",u:24,f:16,sub:"16h fast · 8h eat",d:"The most popular starting point. Fast for 16 hours each day and eat within an 8-hour window.",fl:"Fasting window",fv:"16 hours",el:"Eating window",ev:"8 hours",bf:"Beginners and busy routines",ex:"Eat between 11:00 and 19:00"},
{n:"18:6",nm:"Extended Time-Restricted Eating",lv:"Intermediate",u:24,f:18,sub:"18h fast · 6h eat",d:"A tighter daily window, usually two meals and a snack. Plan protein and fibre to stay full.",fl:"Fasting window",fv:"18 hours",el:"Eating window",ev:"6 hours",bf:"People comfortable with 16:8",ex:"Eat between 12:00 and 18:00"},
{n:"20:4",nm:"The Warrior Diet",lv:"Advanced",u:24,f:20,sub:"20h fast · 4h eat",d:"Four hours to eat, often one large meal plus a smaller one. Nutrient-dense food matters even more.",fl:"Fasting window",fv:"20 hours",el:"Eating window",ev:"4 hours",bf:"Experienced fasters",ex:"Eat between 16:00 and 20:00"},
{n:"OMAD",nm:"One Meal A Day",lv:"Advanced",u:24,f:23,sub:"23h fast · 1h eat",d:"All daily nutrition in a single sitting. Covering every nutrient is hard, so get professional guidance.",fl:"Fasting window",fv:"about 23 hours",el:"Eating window",ev:"about 1 hour",bf:"Experienced fasters with medical advice",ex:"One balanced dinner at 18:00"},
{n:"5:2",nm:"The Fast Diet",lv:"Intermediate",u:7,f:2,rev:1,sub:"5 normal days · 2 light days",d:"Eat normally five days a week and keep two non-consecutive days to roughly 500–600 calories.",fl:"Light days",fv:"2 per week",el:"Normal days",ev:"5 per week",bf:"Flexible schedules",ex:"Light days on Monday and Thursday"},
{n:"ADF",nm:"Alternate-Day Fasting",lv:"Advanced",u:2,f:1,rev:1,sub:"1 normal day · 1 fasting day",d:"Alternate regular eating days with fasting or very-low-calorie days. Best with medical oversight.",fl:"Fasting days",fv:"every other day",el:"Normal days",ev:"every other day",bf:"People guided by a clinician",ex:"Fast Monday, eat Tuesday, repeat"}];

/** Quiz: [question, answers[]] */
export const QZ: [string, string[]][] = [["Have you tried fasting before?",["Never","A little","Regularly"]],["What matters most to you right now?",["Steadier energy","A healthy weight","A simpler routine"]],["What does your typical day look like?",["Regular and predictable","Busy and irregular","Shift work"]],["Does any of these apply: pregnant or breastfeeding, diabetes medication, eating-disorder history, or under 18?",["Yes","No"]]];
export const GL: string[] = ["Keep meals protein-rich and your sleep consistent to support steady energy.","Pair your window with a calorie-aware, whole-food plate.","Pick a fixed daily window and stick to it for an easy routine."];
