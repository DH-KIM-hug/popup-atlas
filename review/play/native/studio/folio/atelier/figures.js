// This optional print run reuses the book's live players and clock.
import {books} from '../books.js?v=tales29'
import {boy} from '../ihyeon.js?v=press1'
import {directChild} from '../motoring.js?v=press1'
import {playerAnimal} from '../roles.js?v=press1'
import {child} from './child.js?v=press1'
import {pig} from './pig.js?v=press1'
export function figure(H,spec){
  if(spec.id==='red_car'&&spec.name==='child')return directChild(boy(H,child))
  if(spec.id==='three_pigs'&&spec.kind==='pig')return playerAnimal(H,spec,pig)
}
export function fitCast(H,id,actors){
  for(const [ch,spec] of Object.entries(books[id].cast)){
    const who=figure(H,spec)
    if(who)actors[ch]=who
  }
}
