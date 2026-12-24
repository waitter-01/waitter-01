import {hero} from './hero.mjs';
import {systems} from './systems.mjs';
import {projects} from './projects.mjs';
import {flight} from './flight.mjs';

hero(false);
hero(true);
for(const theme of ['light','dark','mobile']){
  systems(theme);
  projects(theme);
  flight(theme);
}
console.log('Built waitter-01 profile SVGs.');

