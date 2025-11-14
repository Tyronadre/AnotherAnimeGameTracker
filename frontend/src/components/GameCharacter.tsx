export default interface GameCharacterStats {
  name: string;
  level: number;
  maxLevel: number;
  tMaxLevel: number;
  t1Level: number;
  t1Name: string;
  t2Level: number;
  t2Name: string;
  t3Level: number;
  t3Name: string;
}

export default function GameCharacter(stats: GameCharacterStats) {
  return (
    <>
      <div>
        <h1>{stats.name}</h1>
        <ul>
          <li>{stats.level}/{stats.maxLevel}</li>
          <li>{stats.t1Level}/{stats.tMaxLevel} {stats.t1Name}</li>
          <li>{stats.t2Level}/{stats.tMaxLevel} {stats.t2Name}</li>
          <li>{stats.t3Level}/{stats.tMaxLevel} {stats.t3Name}</li>
        </ul>
      </div>
    </>
  )
}