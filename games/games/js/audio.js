const audio = {
  shoot: new Howl({
    src: './audio/Basic_shoot_noise.wav',
    volume: 1.0
  }),
  damageTaken: new Howl({
    src: './audio/Damage_taken.wav',
    volume: 1.0
  }),
  explode: new Howl({
    src: './audio/Explode.wav',
    volume: 1.0
  }),
  death: new Howl({
    src: './audio/Death.wav',
    volume: 1.0
  }),
  powerUpNoise: new Howl({
    src: './audio/Powerup_noise.wav',
    volume: 1.0
  }),
  select: new Howl({
    src: './audio/Select.wav',
    volume: 1.0,
    html5: true
  }),
  background: new Howl({
    src: './audio/Hyper.wav',
    volume: 1.0,
    loop: true
  })
}
