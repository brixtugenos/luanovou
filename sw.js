// Datas e horários exatos das Luas Novas para Sorocaba/SP (UTC-3, fixo — Brasil não usa horário de verão desde 2019)
// Calculado astronomicamente (algoritmo VSOP87 / posição geocêntrica Sol-Terra-Lua) para o período de 07/2026 a 07/2028.
// Cada horário é o instante exato da conjunção (Lua Nova), convertido para o horário local de Sorocaba.
const LUAS_NOVAS = [
  { date: "2026-07-14", time: "06:43", utc: "2026-07-14T09:43:31Z" },
  { date: "2026-08-12", time: "14:36", utc: "2026-08-12T17:36:39Z" },
  { date: "2026-09-11", time: "00:26", utc: "2026-09-11T03:26:55Z" },
  { date: "2026-10-10", time: "12:50", utc: "2026-10-10T15:50:01Z" },
  { date: "2026-11-09", time: "04:02", utc: "2026-11-09T07:02:03Z" },
  { date: "2026-12-08", time: "21:51", utc: "2026-12-09T00:51:46Z" },
  { date: "2027-01-07", time: "17:24", utc: "2027-01-07T20:24:18Z" },
  { date: "2027-02-06", time: "12:56", utc: "2027-02-06T15:56:02Z" },
  { date: "2027-03-08", time: "06:29", utc: "2027-03-08T09:29:24Z" },
  { date: "2027-04-06", time: "20:51", utc: "2027-04-06T23:51:05Z" },
  { date: "2027-05-06", time: "07:58", utc: "2027-05-06T10:58:32Z" },
  { date: "2027-06-04", time: "16:40", utc: "2027-06-04T19:40:15Z" },
  { date: "2027-07-04", time: "00:01", utc: "2027-07-04T03:01:58Z" },
  { date: "2027-08-02", time: "07:05", utc: "2027-08-02T10:05:08Z" },
  { date: "2027-08-31", time: "14:41", utc: "2027-08-31T17:41:05Z" },
  { date: "2027-09-29", time: "23:35", utc: "2027-09-30T02:35:59Z" },
  { date: "2027-10-29", time: "10:36", utc: "2027-10-29T13:36:28Z" },
  { date: "2027-11-28", time: "00:24", utc: "2027-11-28T03:24:21Z" },
  { date: "2027-12-27", time: "17:12", utc: "2027-12-27T20:12:14Z" },
  { date: "2028-01-26", time: "12:12", utc: "2028-01-26T15:12:25Z" },
  { date: "2028-02-25", time: "07:37", utc: "2028-02-25T10:37:20Z" },
  { date: "2028-03-26", time: "01:31", utc: "2028-03-26T04:31:14Z" },
  { date: "2028-04-24", time: "16:46", utc: "2028-04-24T19:46:50Z" },
  { date: "2028-05-24", time: "05:16", utc: "2028-05-24T08:16:12Z" },
  { date: "2028-06-22", time: "15:27", utc: "2028-06-22T18:27:26Z" },
  { date: "2028-07-22", time: "00:01", utc: "2028-07-22T03:01:35Z" }
];

if (typeof module !== "undefined") { module.exports = LUAS_NOVAS; }


// sw.js — Lua Nova · Sorocaba
// Cuida do funcionamento offline e do aviso de Lua Nova.

const CACHE_NAME = 'lua-nova-v2';
const APP_SHELL = ['./', './index.html'];
const ICON_DATA_URI = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAMAAAADACAIAAADdvvtQAAA76UlEQVR4nM192899TVJW1cr7DxiJEQUGhAEDCAYVDTAQZobjABNGMXiB4Q4NCRccMlx4a4LMQIxXXhJJjAmBAB8DhAyOATFR0YgY4K/Z5UV3VT1PdfXaa7+//X5Dv4e9Vnd1dXXX01XVvQ5b/8pf+wYVlUhKR6pQJKKi458q5ek8UGeg81DHkUKWiKqIzlN18kk7Tg8nQ0aTTlWjaEoxa4862lX0g6gQgkSfQ/Y+jSKjPINTG2WWpzqyDP7ZJLT4iFzzo5FlkyDzbpEVJMjcOdnN4sRETG6VQvBPLAuDXzn3NpdkInJs0DNOC3pQQZ6XOlAk9ELlrJ6xAuWJFhVKk54wvkeA1iNdCtYaKuq/d5jOAYhhSDh24k3Wc/J4RW2aySxVOQL6PgCKY4KCBMWsVKXOqc69gGmEU2zf/eOkTMu5LNLG5BatYiiYDZRMc4CLjNNWxbDGICUxNcXSKPd+7Y1bvlM7k7ykEoL9WrOupRyuRjriqamZpQU31pv6mkQyMCfZbbS5CjVadaPN2HYJAEQM+unAVA1XkKUjJPSg8EszpUGHpMAH1dgMJ4zE0tRGjyt3Z7AxEmtqBNyIW7gV2QcKhpOAeQXTrx8+bB/hs+kbYwgwBlnHDkOdBRohSOmXHiwtqpNzlQgaYV3E48DurPrFomGbFvUBUsmbKsjVGCZdDrBI69nGEhUe4O8ixkq1q+ghqnpMAiVKDse6sdugxYlnc1WgPPcZqDW360k3hTcYWg1lVRJCV2suzaQjaY+UhSwSMDiQWYqxtK7JpgiV0vKEJil7n7VEd7XmTlvAIDyu6qaRynPHK1lhlNMaFxQsx7b2sqAxmZIp4vmn+LHBUAPsgwTdeq4yiTfaTGmXGiLTXSr2J4Wi2QORo9OkgJCz15k3UhDfE5e8O9CZ5T/wsQ/9wMc+dMZ+14eeHkFT7VM/AUBUqEzYYaB4DDimt3Kb8LGObih0tUNH0qiuAJuLrm7lpdiDYX4WpIUgjIj41C5Ps12p8SKw2eAZZhBNnUpx3zAszT1SRUVEPvbd3/Sx7/kmzFqUUhFS2phI0qNsT6QWHBRQqqjWlbVTQ2i1NN6uIXwwD7SSLzRp22GQHXqSBGDJmGHxfe8HY8FFSqIvazSmKhElQObcgqyzhPl34iwlv/nbf9jtjowqJtn/hWiXp1HPhjxj10ZFTSzwYmaisbOjIpYtIVtVHZtGo/5sQT1nbFKN6ioWjStwUZfF/v2/+9nRq3/xEz83GIjMja5jOvFmvAaal2gBoVzgC9NBwpSIqB7sW1VEfvifftcP/9B3Lf6roAFFyUYbw6YogU9uriAiIgdFC43Nzc5s8jc5u4mwpSnhGwjc2iPgoTGzFo2JCpsoXZiEAfDZ7P9L82koVOfGpxjTqai89J0T4AKKSL6gFXBeZfqjhRBak2ATGNZkn7yHyG5uOmA2Qa1T+2K3gN1KtEofyWo2zNRqUqaEv/27/82NCVLjmbmtKUxWk7R27BhGR2UapSj4yZ/4Z+PwF//tfxz2IgyXstwiYqpujKodcvtm//In/k3UQ8lU5KURzSftZnp2c20Be7qeWm18Hv/pV36vC01m5cafLMQ0nSKCY6oixRYdjPWTbveqnFIzgY0sutzh7Sj5IEsOZoAZrq3pv0DHU/1mhkD0msGBPGL6NB0uSt2/iaMbMCSjhqR3QyTqX/3rf79qGQ2Kxv8oPoAwsKZgB3HpHnYklu3DMx5pSaMO+J+4VBYVgiYrzhZ8DQzOE1jjqqHEUXqWu0+b60JWS83yA6+C5UWouNIF16jMr6Dl1TG4job0/hd8zW55LSsau1m0aSaS18Yo2zNuXpc6lXmUI2K4CnOtPIYeceXKOv6rQRrKSk8Ea4koXVf0mJvCgs1bjdOZOUIy3CKQOym73RXSSnXDrw9d2nZmbKo6hqsEi6GTnIIiKpohHnSLJpbQ7m3ozovrto5UNtx/v1YCgCnlNGjdv8PbSU0vJ9TvxTFGZAScGSzFIaqAxIoUClQ4jgrN1u5eSTGxSA4R+fEf+8SP/9gnmHSp22ZTv7TOkxpwaoPcdXkTNplYwS4MrKHX+AEwBDs6jCGfthmrH5NdHc6DNSqohNTx4QKWLgTTHB0aBZ5Pkl6QUIxDD7jSnCs813AgzsBB3aXuVRUVWu8GjN9ZKohdBOW8ZrkrhHtfFc+hUAESMAy0JlHMghqTXY4nrGG89Q5Dwi3pWNYuGsjLXsvMB03idK+WOe358hmCwEAEOLPXiTDFqtC17/jIN2YgRPIgLldQkJjrUcq/AOokIW1gEecxrqpjYum4VMrzhgXlfBVR/eiH/wHNKKSHEVNRhWuds5SNgNIQFF/GBr4FuKp+wRd+I2SvBjRFywKJeDd1HcKLiK+3Mxh23hw1BwWVQX6h9J6o6Hd8ZIr9+//5f2ZRCMmhgUuOZgN7iNmXIcM3kE1eBkFmCWYhBM5gmm4Ky3DbA99yI5iJyEe+/e+Ns89+7o/lZh6KQ1sQc4/KwS1lumE0b7mtcB5TuzDYbbydo9g4PyQrNAhFKJfRA+hML7xDj9sqNnVadYs4FFGRz/7+/5CBHrYSyzSPPuyQAZ2+5pY0uOakXcZoOVllZOsSBkujj7mbASb2s5/7Y1X97Of+2EVWtw+0csA5cVQXRte9yQ7xRBQPkamTqqJHnn3BF/7DZCUshVAlIMPN3gU9YT/TDEUlRI/4vjCbn8ivhmr2O/oetsrJwg5h6fgXoT70SvNYuXhN2h1aNUIzuyx1weJgCd6Nikv9OBunt7K6D3pDK3VzYuacJix/clV/yQ6Nw9qllILCHTYDixUK9CRVQQ+oIc0QVYIEmg8sInYreoTKkFHJBvSoHBgHkPmIPqicoIeHpSOrecqmHG2cElXJKZ2fWWOuHypS6GmAx8VW72lqpZowNn537FDGEHQWA6FuJcBA+eILoKO0N6Bu2A6U06lr6MNYY4sylJvqT5Bw3TJUMR5hfih6BIYErFbzWuSvpelTNjR77kq/6pz0WNzpMooi1H8fsaMKXGbVbELhLlNF4Xzgj5y0smAIebo3KajByad459cCHTA8jrcjuYRMzhU6zD73SAtDoQ92ToAT/591jvSaGGivU5JhCAoRTror8O5UEJxDaE+5qTaBlYrnWVC7EIXj84A5CTV8bPSIngE2eYkUQiCGpvYQmml/oIPRyWFIYK2UchDMSYwyFbzT3bxp0BOSs/MK6cvsoiHtUvIu8heaGNGYjD2zM4+G4FAQt1LEEhJ6m2PvRRGKhjxZqUAHgZK4S1Uj/ghDkA2cwA5JYAgEE8KQc6SB8Qy6wUyn1cKBVlhCCaAFOqpLL7zDJEpSKxIUKBIajuwSsItBx4mSDUKbqIrUJZwj5rx2iyxMTKIau/lYkdx3XwJDkLge/5zl4siURkJU61qlYEiBK3NCjYr6vg+OBJuiYfjANM96fg7OObGBE3uIC8Al9FDkCBPFB4ksmWYj2cQBjdFgQRamtOiJbNLiAi8Es5aCR5PCb2uK1hqkRD4IM5y/qefyiEOdGypd2zA4gSFQ0By8AzTsURoOExgUEFDxzO/i5gGRamW0ZDnHih6FWAUGBgChR0qZ0FgnSDOhYNZUo+V5xZXxIU4nnBauBsaRdr9QY9XZ4s5WCLfEMFQ0qhkOK09C7PTM0QRdiToqhrzjObSERR+dcK8Jo5RzokaF7tBz4wR/mJvmHU4lAigYsnBMAPxAT4oEvQj7q8iIJgMckGkFOCMUi+74ntuq2FXBPUT2+ZUoBk33p9Ed6EWFsNebC2G3RjhLy4S7i6HshS9mKEQGPDuavEznraU4K6ez9TV54GUeKuRCr9DwpDB65H0H0qEnYEU9Z/SoSCwNV2/Nyr/nvBaUoVa4lPqXQ1Z/N+kCFejM05F40iq2VnrFfRMcveyKRlT0AIYSRUoKEmfWD3su1twkHIvDgkNXkYbhwa7R8ezWkRQYWpd5o0JHAvRgxwtrhb4hHhAUEvJL3o6NuYARTJtsLC+DybRojF2ssNBnMHPjFNFJi6FBckzd+RUKAWj4CBKGvHHCUAmJIjYAizglQkBJ1p8tv6BHhQ/FHKWc4r7BfpAxLuiR7jyMOvY9RM9GIPQpkcosL+jxnjBxmD6hf1ihg46WqxUbdGHH4xJC1K1MYlDXOxnVcy2KFR+WAG7qt76OBzfEROd9r1OKMTDj0sRo0OJu1HEP7Gx6jLtFc+M223nr6xDWdF740NGS6E1EXoraqXs5ItQ7OAYzAVHxip7A8gX0QAbBCOc+OC/MJ8mXWU62Yy0MvG1KocBf3bLBEsGlYkj97uRSOrrkGnUVxn3OquK3PYuI6jHujw6siZrf7MwY8oZ0QmBgyEQGQ7iV3vs/ao9breE+aZ0wkuicSj6VUVBSMlXCYsY5OVmKildbE5YQ0UNHAJWjoIcCZZUVPWB+kin3iGYE5MDRFj1NrsphatWmbGvPORvPTiCGVOJYHTpuU8I2wM0ZgYtpP1Qm7z2GRMMGaWBIAj7DSAUMxaY1kngczTSsVo7VBPaBY60xTVEBCn7cFRguW8i2PIQeiJMSLitoguEMfVJRiSPWXoFOCoE0VObNN/rnXBihqIG/QccTkltkAo9jy7zCXMGJA7w0SgSFAhV4PMTqGMuU2KoOhYMCRs24OAuxEcotmrsyoWnAk+qBQYlEDJ1hrIr+kx/8MAq8oCdaq2MEA6IhkxKIGD08eBjvZbbiR1bZWJcmolpqdWcts1J9wVCJ1AhD2IgWCs3tjwgaCB6SkXWHIYkgGSFygCooligS8CJAY9zn3rXvdishr1ZD6KR+RQZ6VP7xD35YcIQIPQoVQGSaagIA36MHnRdITFpyrIKe6sxBDJ6y2p+l+s5wxAuU7HBLSpW0dFkCQ8kU5nmyWDGUWqOJrZmJMBJVcTCCmldIOEm5FoYjAiON0ImKoqLyq7/+ORH9tV//nHs2sFGACyX0wFxkH9ajh8YJJwpAAfguesEplSXZ7FKg185ILqLAecz/67Q8kA93NTHk2f62ujAUBUN5ER5GnYCTh94iOhMJ/6NQBl3WghAV1b/xpd/aDcHEiLCqQGmawiQu0meCPtVvPHSq5IldE8n7gzQGLlnBBI47iUBm8KHYGRW6oQwAlw3JUr6erQjkMroZOhPcRUi38uGd0+U2ReMCvMeZaTyyLndOz9dsYl2RuCdxvfVRzG9lxKLJLe9JjJshqXtmB7sqfMoHoIOmBw2VRzwq4acDumkQhSB+Bz0znaEHY4mcOZIfyYMgovuipfwaepJs485owkPrJAqbHmWqGIFCg57nzA7lNE7vAO4slVUUGuRZQ1XjokW0+JLnGNvEJ2eSU0e7F7SKlWb5UXqYg5P/Sv0Ygey/E1wPfQgHaK7YfNXyq9C5WKD57LtobqGoWmu11DdfJplZvJXFX9gyK4+OWG4XSZYcKhZrezHVuY2gaS3VtxGHmuw2xsXmTuFc2QscTtpYzJvIeD8QQIT1jwONUzZwFM+7h4UCB+utl/mhDXBKIJEEUQVNDh13YAhpe/Tcsz3NYU/LWUOzsqAiITH3Hq1UFBFVvcVukMYe0+iclZf8BIZExgZNh6EEywTGJB35TioDHSomh9hNXIuOtsHKMWY6d6bEAkVH6l7BpOF0Vo+o8njmxwCBJcyiEasoVkIr2toXIeNU1AXOS+Nj/pFTYPRAwQXP5Z89Tpq6Wo6VhVkbCfgz2YHLHEI8+7JgkF7eR6Ra+qjL1QUUOgWukoNTy5msQZIq0BeYkWUkiwVK9yMs1Gp4nFy53mKcADGd1QMkYWBGMpI8QClMlyMonOL8N37+q+U0ffyTf9FWXBlaNjfSvEwVp+7T8tJE4Yn+apRMtuGP1M1V7kZXOxTmJ18ak9vQIn41Y0p7jEtb5l5qVlBRk5sFgm3uaIu72ZdVJ3Wi4UxJ+OFSGrCcNdSJkIkSeoIKmgasxz8wDDjOjZGSFKrQLAr/zXuIiXQNOopt8mUOFX8FT177HPlx1QGhMqAAFybmtUu4MBWcBmSk82UyPaqHPvPig2yjokMnzI1glHqVdHwiGQPFgCwmlbAF6kq/Q7CgPEHzuQmMKGru0bNYwGLpmnu6dwhT0eugGekh6Hzom7/+D//oT1KU5fo5YIjrz2tT4jTxcif1S2IrhlzDY8Tmda7EkGScc5jdRvvltYvHMCgEIxU4HdZKRc1uLmlsAMxpoF/yFR+h8UnfI8U7hKuUsECzgG7rTh5OpEBWEOaVED3ghWhdl8joxSugg5L3PvU1VWn30sc/+eerbasJWv/QN3/9OAgM4RaQJyt/Qp9xZFzXvz8ld2Us9njyD3aN8in8YJKbQ5h7s7Z13qYSagxt6wTQR4Xd1DxF1ad9VtBojKCyl3Mg1nCbo+MJsoyVoC22XDv0VOdZTJaIyHuf+lp5PF1AT+MTyQKJyLtgSIoiY7OPMRRtODKCyfIUtQkgEcoNQy0jqLAwVcqJVP3ABz86R0TAEIirrVggURH5vu/9ls/87h9JVOP9+Pl5EHqU9O3qVhV4Q5Vs0CMi/NBuyKhF6qjw3qdfgxt5LXROkjEqZl7i6gxDRg+l04ax7DAkMlbjtsOQlRZaG3QTSLgjPs6Rg37gg98hwtCReOLZzyFS+b7v+dA4/szv/NcMpMmGaS6XEz3LcYbPWppY1oVgDxf0kGcVfTV0ZIl45J3RMxLYGjAAa+ZbYMibSmJycZPYsn1vnIEW1YsvFTH90q/8DgkHkUqU9FaSihza/tj3fstvuwXq/ZdobD+XyAm5g6csDaMvatGT/kpBuPc+/XfkVWk1PB1UrmCn0KSfKDnC8UspfCKGSi75IvJ8gA3imcJwnOQd/tKv/M66/BJS6xIJQbixsUD+sBDDYkHP/CPs+qoKnV3xrMRv5v7Wa6Ejq+GhSIpzz9KOwMphjUIvYGgTDwVHI8b4Apc1mhZ8O2yUVEdmJiLgyExE5LbkiFks48mHRSb/gU1orE6cIFwEtK2FZEFPmfWX0PMu0BFGD3VqFYQT39c807/62X8+Dv71z/0Hy1I6nLt+kTH/JtcgV3wfOVx+GCXHxNDgqPMGU99eyvdJx44ALOzH0OFeEYRqY1DnflHGyyoicshR4yHVl7QnPFQYuPBI4modS0OpxQE5VEBebiIr16YazyVI/TT0VPe1CtIm3Z746dSKFDjlNtHoHLwgXCSvhJ1hyGE4K+ZbxseIO4Zws1tVTXRe80JIyZFfZ4AgdzilfQplRTe/7G9/dw5SrtHL0PCqnrduQPuOuaxQvB6ChS6OMEooIK/oceA+Cz1sex9Gj+/vriUiFPJYoeJQtgSoy6o5qlA8xWcc1YhwgLyJhFwQK6JCnM8BGQBN5qUMHkEczGUAyRdV6Eiihw3bsj8AIK5bUASXDj1PdltUdHa2KaIr8EuNND66XKj3Kw0pCRicMzskYXxUyiWzcRpt6aFmFhvcUZHMTz11bcUKID2sqn91kJvLFymqpR1CGBWOdJxaWMFrAMQmJNjEGrw3dcQNGlEV+a1f+Dp5h8SGh7hzOlmxrzABf7UQwHdMKFBFCAJTXeFWjhMMTUSUOu4EVeKZGyyfIur8eowY63CLh6IRG4gfn4Qkd8IWFogvJ+VwgNJwqLTqmRCnxfCsldmPYSGjp8g0/t4APdxOf3JaAPNzV4WMj2sgMSSp7gZDMtVdzJNg1JPXwZznYWJ+I5ia5pNfjgj/A/Mz7FS6Zhc8kDDr6OCkIhZfOFeHBu4joZwaNy+OakXPWu1h9Izzd0QPickNrCS7qmcZxQzVNl+LIYFrqYLmAQNkBwaiTOLB05FhYQ01v4BHAEYRznlOkMjyJK7D7AVtNRiXzuzgaMAHHvaOqdikCp1+7iu38u7o+fgn/2JrVi6Zn1P0YObTMCQ+4TsMzWrkhpzCnGWiSv3GWJFhrNwqJYz08ByI6B1HjiSlZ3KVbmldIo46QqH+FTrOQhlpi00ivGwXQG+BnrWRnrRfeZ2gJ31YZjyGIQlVEYbSKxGGZBiE2OOR6c68ms0oKJqZ0XrsFPn7EeAWZxMFmS2Gf7q2BFrqd5DXN9uNZ1HxUrp3XePejMAXRz66vHFxb4dm/eSVMrwJev48m0IR2hNIP/oj39MX9ChcLXxTcwfbLIVJV+1zTvEqf53tjanXjGCnsmM+q/+hBOMoi+LDT1Ql3s852C/9bsHUQYdGtFThUx4phq/AQDwRPXVfa69eLBro+dEf+Z499lY+NIFQE8IFSV65rcEn0+WAVc4+zoCyo6pOCEaywCj1yUjyPIVuicj4Pum6Wk4b1OFmDx3oA2WUsYselIm2ED/N9kD7Uga9nsPJL/3y78R/abCwQyFMXzLvRKM9p8RQxU/XOI520q+QAe8B7btpGbUpOHHQhMKLfZj1VVVfAM7t8GZ3HLFEjmJyTpF5DigOCfCvNllEn7bmYqkeqvtLv/w7q/mJce7jnNKMU+dVLohNcv9XI19jpRyBzRggXCJBFd6OHCUUWWdefRBtjHwGzDpjI4FNpvjQQVNvb3pZNEfchcevvnIWxD3LCPQAglCuFT2feQZ6hvMqYpymLUFboB2GTuySX0lCGEFYXTHEpTKXQ4Iw8sMOMU0m7fFA7sgKvjHXYQEfvZg/5veVvWCRy4QAUCqF/O/66D8Sld/77H9HSq0xDLIrU7nPXbNel5ZbfC4wvQowsi+2lu9rW3zqNQwpPfgDO0QNenlbyBkdCneyJqXEFfuQYnyW2ww2SBLHxAuaC9pflnqIrQd7Oqqr9B4kIdaCyVnyW59+ivNa0NOp9x5meq++crD7rCbxwxgqdkjWL5TP82GmTveKOLfLnwe84TDQ4VmwX/lVX/eDRKdCBihPVARev5H/wRGBWH5Y7YsyCyyQ56EnL1mA8PcA1DrzMiGWSvdTIfatX9BFFBlRwVG1AAZ/Uc+wnkGm51rkA2TKbWiVj/MnkVGYF+5jDGJdXCUBZtX5GZU3hmunR2f2Nuh5UnoCegQsSMQvGzskjY9Ck7OYIqqzBDZeazzqhTCataeZEnobBIZaEk+jomzFhZVPhkueLJ4OitoB3mRvfNmT0132W/v0cDtWzrd0K3xGUbdV3fu1yUTRviwEFUbhQlUmjCik91WYeh5dH4ansz2i31igFVJRbTVFWLQxPLvE6HnKun19suJeOgHORUwBCHLC3w2cwnSUC1xbDKngLYjZmPqDqYAhQbioYkWwSaoybzdUSa+Eqz3oRcJnWK9Jhi9XoEHg/p4Nxw4iO0ghwze2PefpUuPXJPQrVFGnep+WMWBosUPOjnaLOs7gE/M+1yK+hYoWH5mSe5BsBlbk27/tG0zkc//lf4H/youvUvaBVqtyZwzOoHNWbW3rSeZneTpnL8S7N9fxRHPxULWKIRHRBTglFxkMN2wi+QC8GHKjSKfxd+JGpuw4hhmAKaJp8WIfyKXbxyQQEG1Nyy4GynodKp+16XyW3idbpw/aIaRdK+iKIZGyN9Qw8xeJ72Tr1/U0RvPQSokGgvwl5C8niKG6Gg3vhD7nc1b3pPXrqV72en4LFxOr4TKGztkZH+4wgpU8gt7SbAjIEH7uD/437TlppW0uZXBApGseGqMk6fqAgu5o3tz8fF7jrKsYApjcY4Pu7MQUXTRX/fWNThwcx5TlhSyMs9xUq8dls2glWy+TbY7fLL1zI3aRxwldj6FOqadoawvvmaJJI2emiMiQMjq01NRAWLylNbxcqeunaJi3NqszXudkT0JR77/elflF8Fwgq8qvGmnW7V0zO95yGUZyAUn1akYon7aMZtMvC3Sky5lnujVOXK+isKuloiLvPeeyV5eyzWs4uGpqXpsSGXeczj2vt5R5cGLarNAaQa4ZpEEKDcJXh/lekAg9lSFZThnnYRDjrV6uaHRi4lddn5S6u8a8oee14uz2XO+2p8sUFsxY45zHUkQVG3DwBhEapHsRWLAHVlOFL22X1xt0OmnwTsYzxBCjsVUhIm9kfj4/IbNj5wxDV8DBGBqV7iNpWY7vA+cmigoHBY/AM8WK+5TzBXNPbtFpcy7gDLmfhOdPTI/ZnXvUJvN5qsucttS9gVnjU8p2r3TFHlF0gqbomj3jO5sxphpOhRHkFz5edqvwfhQUW3pAT8su0dPQQ/7rHZFzFyl3vNgVDAkq8/6SyxJDd2pUSUQGjOA1rzuynajzZrJ4wBprubV5oRrS9xzi0TtXKZq6CB3zQOkd3ib2eUmXzRpgaCRdykGZl2IPKRhaGd6rPVC/icDu2Cd+f5FIBeOhY3nVsYUi21Cdyr08C/DmaTsQD61qTsvvrKQ6evydicakG6Cq7PUZmb65vVTzwQtSI/gsrcinor20Lydlr9b9w2bqzdKp5XjMiy0lJ7x39qeUZmIrsI+xS3R8pQ43TNZIpLt1LHAEvUgqc3lnIgB5wWvVP2u/f+j5+Cf/bLtCfGZihnl2JWi6mrSYnVo1wxq7ExLdhxXfIxLti+BNjhNJhWoUOL5sfn/YiQmrLW/zNf7dT5+PAOiyF9sTdtHvAxC5m3SLHiZb/NnrhNgFJbuopiU7qIbmEq5lWZlCU49sDT5t0JuwcOF92th1SZbY5/kY8pl/bbm097R95k7Ks/jH7oNpfqVKTwS4qQQq87s2RNuH6kv6oU/4N3I8c8aepIebuWCE3hRDaXu6uKwnH6borO0ztazW4AwqO5wdDaUSqx5YInL1ggRvInw+072I4TKHDYZeByND9OxaPMlnj9YthLY3AC5vnfAK13cYXtZWT1dts9m7fEv6lV/9/UerPJJ2Qe4u4wKXbR0LP5ORtJQTudDg1vPej4E7Cn4stdaF3Zw1PoF8KlwXX40YZRV2Zneua+FcYU968FR+4JN/Jg+tux/LfARDUmAkW923zPqzE/RcMaVac3J9deqh29Q9rjrS6sK2PK4Svk9RzmPpolCPqr36LbvsyhbK5ey+jEvQ258bZpyr8V7MbFq3aaoFmg1WI/KXIoQ5TXe82JZyybzmyGoVKYSPzKIHFo7t089+Nrdo7jbd2KBu3d0xmt4OMFQt0GYFvxPkYnpbo3Qy3o8IsdHNWTUrtR7t51LllMcpeiLxNLqKzruIKk2orxZfnFxXml19O4uju3n8eUkPG6HXsZJdFC2Yy6R7JieNnBCASdn7t/OmFqt0JcwSbVzYpQsRpzSfD+CYiPZ6vuyRuLxS3odcv/66bvZOqe7axG1ofKE5CxZyEqNvEruwu+i5EoX95UlGH23ZSX5j1S+NrMHv6wgK7SMeVUSumMt9uqRAGKSTVdiyCFQ5RdBToqVHUmNz76vkwkpni6FPfPxbHwxzrPt9pPZD8ViXQCvXJ9IDU64B0KtN4Sto3jx1RujaxM+jcfKJj3+rBIbeum/T8FyO0C9OnKeojQmOPvv17N/f9CojBEQnxBVzv/YbfyD+f2a90WBcXDi9RUuPZ17eSMzxOnftu6L3M7XriVfI1mOokjyrcxsX95BXXjNMBL8f7lFWdxMD6Ow5+xTnrK1Wd2+arrR4x5E9gKEt/1cjqa9rZ81tBYwMO8vY1RRZEVApl/hwsUBmFx5aPC2/gqy3TP2AvROGrsFIAA3n3b1HdhU6izovj3IHqPoe30sJ94EMAnYTOV/V22Zttct/y/QObRotUh7o7xjrd1kwv1OlbiJ07uOq89o/fHZmfuxODGQmcts6spMXi/RT+y+jEZIHJOw9zbOioLvRAZEuJ10vrjqvR+XHXm8BdC202I3ezhq+GYbuhwJI9moMyQ4wr0PSRY9X6ywngLzIeQQ918yPi2oo97Gt0PC6qg9vsO2Ffd9P/d99Kw+k3/z5r+6EWcToM94FQ3KidHvk95LA2za3o38FPSnDFj0LpcgaKHW3c5ylqO3XjMwfgIXMWqNmv0++rGmZCmq51U3b63cVPivsO0VPd/IIeq40Q1RJtnzbRqQzAA1o+l3b63Xlh28TffO0tGa7i6x7DMnVsHqtJ6/q7D1t7m1lMe0JnFNjvECxtVSWLE/FWgFU4eKjuMKozemuh5vaU18IdNbiO2OIsy6aIqz6vHQZOoLA2aNnF/4stOws9/bORF7y/UJ0lw/W1/zm6A4042tZ3wohr0hPxpA8DqN3S6exi3S6vYueDRQ7ExbmZysMpQODOhtpBbjNwDsIu4jOzhrk2Ov7fupP7sj1QFrk3RBtZtuWSTMObx299S3Yptwg577n2maYzd9ZuOtjC8L2dg4zwMxSyfCT8m27mflW4/6bP/81fRNbqJxgqC99n2C0HesW4MZu67LnMj4B3GylWo5KOl2FRa1i5z1/vl+f6U8Cns6LvFnauqxNgWzdGZVThjynQxsH0xeubqsjitzWWYndNlKcOa8242UarRwHLcRzHdZftzARXWBknsPx9ZsF0tnEvYBaTjCU9AtaoHwpeGck9RreZCX1OXREwCct2TvAXsvHr6YzOayJuUsb1mXW8kseDc6fFQbdcV0P+TLK3vZ3Mxa2/J4kp7GG+JQ/D/Zj6FlUTQ1xfmkj4qTlzTJHnJ503SbHtrwXIKQrX9T49PRehkGbVs4wtCkzJtyke0hZIcU1FuyfztHxYeeyu67WXpjDb9uWhaJHQQOaECX/vUy+SnYda6w7PyKwrsdS667fW3ynmc6TZ7sy692KnlBAXldGPBZuG1pM9/ewH5hNoc9NY0zZ34Nv8NdUY6O8f4HVOrMOX6D7fwvPQ2hFISBzfDYRGbXtpsiEBuGJi/lTS1DFWWrdMyJ5dFXtJ8bHTcTFdEujcKf9OcQsRXx2sY+IiFmut3sn1bKLdEjfqwKmFU15hib17t63ye2yFq6mxYtBe6cZkH2qnNUdvEsfHgDhTWLa3jE8xvEmVNiqZez7yaZHVEDsTOxmkY62AmYCmJLFQhcXYlCOToU2BX+6EVqb3wmwr3gBRu+IpPt2En6bqLfnaFWqPOu2esxD2k7bbceMEpYclJWSN1xc8T3Qs3ahabo8QXRG82DaGCHZ4uWM9J5gWyS9wjJt6vqa5W5djnHLnF4VgS6lzjXL4mI4jIg4vbjANqPo8fQgyBSvYoiHfk1vfrsrXmY13IkbTZUdoiLxjd9g/axkl7eD2rrSX/LbtBRJ29w9/RnNpXvS/a9h3d2fWtflXMLYbdtbGYpId1O9rIYUP5Ef2UA8TJdgdhpim8jHfvL/dASPp8YY36Pfm6L7Hq2tc2KJnoMey9HdGp7SGO3HERSKlbK2cbwOmj7GbZMdEd+0qBARvy2aQx+6vBpC0D4FHLdjct9GP5Te+9TX7DH0GqvAMHpc1nM8beqcQhqg06EH9uooC1kESBM6KaEJ0XqUPamNHdqscyCtxzjxz5i1CWBtkcsIPijM9iLrRNHTjJDw6O0K1iqXCl+LpCtpTOx9+9mw1aJxWO+iWFWdxqOoaTGebhVubtGYU1oRkWGBSi6t7cLE4JLAoFaREUBHgKaFHBTMj6dg6L1PfQ1wXdOp7i/A6K2QhDoi/mfmJj6bOd1DhyFKvFf9hR4XXWN9G0E0CKMi/G3l9Bri+c2cul63pmh6fKFL3XC2EZ1ae5H1yfN6SsIyhhAXKp6XS7KHs9elOV37AeigI6SwVa+GRI6kBjq1CtF3rQKfzD8agKGlYNsTH+EWFwNWzOoiaLjIpQPPNEIgyaKZC1i9Zl+45/aaX7tJY5gXQekoTMNSkaMaNxKshcXTUTRLrYUtKjtA1OiLmMSX0ZmIX85a7UfYJLG51vdGTOdcjPW+2dgRGN088gqZhVmopsieuKYHM2OtHbrMRq7WfI0FPV1v9egJg7KSL4anW44JEzUTBUxWC+zSjB0GIAQrswTdKJuH5shtiowGKSbEup/qzefyTUREvvc5RuhreZKtJNcsDNK+BiDnbB9ED4ztovPe8GDlgp4MkVehTMxuPXrQGrlAR/jgiMYwVg5TuVhLRxsImjASYGGz09UAZneTUt4MQ9vtsevpjZDUtVOP7IaDzNSYb46OxfDEGJs00DERk9tU9K02k6v4W6kkcyMRrUZEPXbjZdSwVDdEUk4J416bEAzde5pBS9Tv52MI+gjSNgSPI+LdkbQ3P+gDfNxvVIq0FT2wuxMEBB2rt064A7qhClxZubGzND4txW24MISFkWD16tlikCz+1o0HQ3EDQyHKGYbePb33qa9FWVyIVvGvhYMtv5dqdbbcp+iyP9LYo3mWNkcCPSuB2wWp78nI2AXmfFiKCvECiNwy9Md6crnlTINj1OM+JyXCojdFOFQbd8YYep4jo/6zICW9i1VJCOQQ3vmNKZfnC9cNeiDoAWX06HH83KgQDJW5tWN7A43B3RspjFMdadui2zASJHuxaSuMsntoijJOwnXB+4MhHAju+A4tr4BRS78BzsZ5dXjeo2dmxqju3ZZIY3hgzC1n9Iqb6n68yvBYw+/5/UA0ceJTJGgb5gAjlwU7jf0HS9ljCCfUMzEERshlKRg6g9EVJD2Cth0kGsotemhu5xh6rRi8NeJBw5NKLguuMEXQuGE2MhATOxwhgQBL8FhaJm8bkQ5ONMwwhhlkiiwA1mEIZH0/MMTT6gwq5zB6Ano6yp509S85etinhM7e8Ezt4oIrV+dCdOhrg+QWMI6LqS564mDEwIEkd1eJkNB2oi9AszFFePp5xFB0FTPuwuiiTTpPlcM9eOb0b4xRlBM4mLIxPObXSV0lJcI1m3etSraRjGnk7AhrBLYnxZbh6MS4M8kssgOuATjCkEFHU14Efx20t8eQZBdKxhlOXgUmo4+aTVnopHJeb9GDH9VL7AxP1G2hU9UtbkvA0cywyfJ+oFsihrxs6h1D9EA1wWg6qPSTPGsIQ1Iw1Iwqd/4tMJTcVzEeAckd2k0B6XmqhLbZomC1KF4/Bj9MFPUJDc8t1ewKZOi4ccrKyQSBgdaG7gfKamzwsg4qPqUgoAFCBM9njR2Gwnqto5wAffa6TEi2HQbuIck62piE/EulyDrGruNOtGA/nILN0cxDLfIwMnbQFvCdg4CYjI+qTcg7EsOeGHxSJlqWxRrBpLDxRrTowBUMRc9QETlbomPviKGNI8O0x8sDNuma4bpHvdpo9D47QGVezvrW8IRKjQbcwTdzb4h8J/EkdE80ISkUy8gRAG9xQ2xYxyNN4dbInV3CEI0ugPX5GNrobw8WtiR3UkOwZC1RR3JmN+M5ORo79Lgmb7nUQsOTWk4gQo5r4gY2MkCDIpnpl37Vd85HMbQ8Q6Hxgo14kFnjPg58Jdk8JqqsqSrxxHPWl/gy8/HH33yu5UkQfgPaPPztX/y7VROPpO//mf9Xcu7duMHPcW/JzjFVgpww2h0LmFprzg49MTW5HA0PFqCjq4QBnSoeGI4jKk+AZRjnEyGNxwCgL+0pVrK8VDvpY0oZdMaFwjFxDo2E2Ssc+Dld3t6dlQT24VFy86F4AD03qDZyztBjNtbLMOCoNkIPWDnSo6thFt7qIg08V7A+OHc24jlo8Qzs3Q0sH+oYMIR9nFKtGLrBOLJDFBY0WsBBfg6GrqGhpgINzH+ITanb8LyGnpzKMuZfGh4wLamvdHRePwOLYUiAeUVIPtssoh/44Efds4RvoVsFVQ423unI0Ot5HUV3M0knGbRCvuzwhtCXEQd8RJFvlXyCO/v+n/lTavFarftIOYuPDP7kBC7n6AGzEoEOTbPF8Aj4BrAOMWtvBm0u8gMwI0M/8MGPxrlqxtR6YFAySjOnYkhQu++IoRoAqUdL3kBRsTes+plf+Pra52vJMcTt7unfH/Q4mZUzhkh6gHvoscqxQkd69FAbUNFERPRLPviRDGanVtfIecXQUKUCblC7VzEE7LYYcqS9LYZE5Pt/+k95DUFHDzinJ6IHckzYkAj6fUIPua1JzIYH90vA38kWOhL+EYUyMf2Sr/iICC6NekdGWkXjMRwcLtdiUUYrNfXFVcEcYgjXZQVD5Mj6N1QNiVVE5PWm6Kf/NNpB1g+wuLOyf8x50R5HsQS88kiDg2u32VKDntXwXIUOF+oXf8WHBQMLXpPDGpwdVqrYMdGYoldiSKmBi8FQEGFX5LdehaQJo+CyOenTu5kfrNxss1lPu4AGDUuPnj7QrjIYi1w8qpmYfvGXf1iEVALWBHN7R3ZEfu/OCHbgy5CKYJIfYIyAIUq1AoiwHGxfASPCkDNfUpM1xr8DGvqJ1EepSJRkccyuosdA0UZKD3S1hmcLHTaO7Eb1i7/820WgyyoicsQONVoEyUhFGBYYF6dqOzu0YCijrrsYAiq2bZgWnEHfHkZSAyNoqE1jbduWOAGetjio7ukyegIzRdUAFFywb/iApIlzDt4l/Jp+0QSQSHUPEAQRjFTYosjjGNKkdNZbDGk0RaFXVlkCFnrTZwOjQfLep79OrqUzGFHD3dK3pkJiImM7rFZsvNJW64QPtD1gRvbo4TgcjpJN7RZs4OkX/a1vyzhmjoP43FeEQtqD8HVhG0bFYZ+walITsDSClVl7jyG2OseCob0jg3OopMmW0l08XYHRPQA16BEKale6LXoEdm5b9Ixj3sS9VaYAo+QK0IGS9GGYq3/zy76tTtkEDCs+qPQQh8/MSFt0NNfLtnYIwqSi2dZvqsqMulBYJUhRfs3KDmwc0JKu0o10DqDilXa17jmvrfdJg2QVQeHgTgyPiQjc5AqXBhYvCX04xIyveuT1r9v0gn7FJOveCgyT8XwckZ1xbGTRXkVmp7sFjjnMlncj1PHFLTLumdVMzJhX/O76G5lUFwgfQw/m362ECNh7Ojc15n7L0WNn6DFQkdBVzlk9V203NIbjgoeYHeEkp4wokE0GriYvdskC5NE/EcQQIKbBEHC+5QDEgOUYZR4KggQX1bzO7MvoyCb6Ghein0aSe87LsuNUa50wqCaZKDK/C/UEPRNptzQTqfVQtUHQM3ETshyOFMhjGMHS0FI4AYQh/mYteix6xVAwh1Hxw8UrU2kOJEaQXHI1uYIuA5Abyt8rsfO9/MHnJo0sRf3UAXMjYu4tJHTsRNTegh74FwYhDJCF+XfoACcx86868KyIWFxiVZ0NzDdNza8vNDEvUlGz8YYXVTObcYzdTI75PT+WX3BgYiqSVFlzCqBjMePFI+6ZXKaYGc2MrJCD8qwLYKx8G8MczfjGoRiMi7FPmQF3aalprngSCTW2I06mqciZic652B72dxbkS8CU50GxyDILD56GVpBm5sYp3aEfmNtYby3zZ+Ub2JVVDpoJaC5ZL+vMKx1FX1hoOqX2imZDRIdPSKuJuuzxwMCjSOnfQm2jG2l7Nog0eKtVRredz7KKBRz2Oeh2SI60BzwpSIpyWxWdYgGGoHciYh2GwgNiMJQTYObVlwPjnIDx5Ixm8NuXDO8SAMaohXtgOoND5+BsOah14iN/LXEN074JFrBRNkKuRtQyKAEHeQ8dcXHsZnLEjLOEQT51ljAKv4oZKaJFo8UOuRwwUoAhHq9ZmF1YSnHQ0VYvHUXaQvagTWH4WPl9kNm2EUtBLR+P8DaMznN2xUogRxjhEuWBNqCea+8cNYp4EjCL1ZGb3dKivJiNqGfw9u+Ij1drjohnRDADC3qoeFQUsYrTjTdsjgDE4yGzGWSMz/lOzXFgdhvbjzbfiB8vwPN3dcrI9O9NjCDGZMZUg0ConogsW4UmGDqdxTjJc9Xzmn8XQgtBNUl1SZm+pkwSow9uIGbcgp4bzsOJnvjGm9bwCJRBswHX4CPz7RxgZ6bc+ZU6QR5sblbFDVMIdsiPAtulD9D9iPO9VvYoWfHY1a5tRnWXrtiNamtgiq85p5W2bKwr6jmnLQGznfoES+GF+aioD5GArnlIecGf7EAkaI1imyMlzoBpPXWQTAa3cK0pm6wYQhFNgFkwhBwcGvgj655jURQXOsEzY3IutUr/ylT7eR0+3YEtBqCOJgJiHW1ffRucppr8LLE4rUWo1wuwO7GOijDGPMn83njUCQVDwdaR4VpPr2ulfvQRPGvOhcA/T5cEUQpeC6qZseVgHK3vjvRpZ0SMrOXd04ZHs/4qfS9SrQwbkXmGzX+pZIYdWR2MikC7RqyBO9MjxaSLt7QaVpWU5Va4JoY8jiLXizkhiEt5CxNVV2SRaygADZwFYGlECzV8NmjbgcX67DvJ6tkdrKwM9sVgfrJPZar4RA1dhVmShIfBAGV0BfSoBBpnMjxpi8hA8AumbthAKnRc+WoxFApHY4OYrbMhjAR0vxs+bgsIcxYsNW05asliyGvmYxi6S90yZK9dOXUL/rbFnGzFmqd3IlUhGm+hoSheBEvogOHhZtyd0dc9mcjyataE5dYOFdmrNeoGAlx16QG1knjBuVFB1SWWtRzSOGCdqxh6jb1q+ZNSFkhTpsM+VlU+GjlKMKhWRsiMtsRqzAGImq/7lZh/Ee7MikbDdvCpyWBQxnXe8dSE1SJi3CVeOGWIhD1LBFjyKXDpwoc6CcdEvDhtdzkZIaXV3xnGKL0GoRadzQxZJMIZ6EqEHCwSM7m580A8zIpywyHFhssEnnm3GIcpSrZoy+CYvYQUfn+PiX+nisBtOXYTPUZLitsucztHbOwL5SaNjP0gE79IlvtG5jfvjRO/DjUOg/cUWoW/E2Ewim9o4etfflJ2injrJvrf7vT4J33JTJusPWwavMOhWJpEifE/QeqKB0EmJjLuzVg9pjEECVhpHuyMmCU8SNz0FU1X0Q6VDorZtEMxM8I0LIEIQthnc+wZkC1EAs52vjHvTIisk7/L3KPEpLR8RtlWNmMuJRPJKwCXT1dO8ACC6vR3A07uMM2Qm9RcyDhbhEu1ytHGMSunBiI6m1zQnXoJYQgsZhPUgMQw1YI7dUZW4XNYUmYa76X8dTC6DKYrkLqUQEGcTSThNU0qznK++QyUIMrYeV0de5OGg3YLrVXhOFA0I8HzhjKQzwGyxhabmDqVXQd4kX6t41Jlt2oEwuO8jDr0xqXH4of0fRkgoFeuc7WxYkWEgDIMes+TjEfiRmThV6oC1vybCH363lgYQAi/cg8b8+pHmhUhHd+xQ3ngBGzDYh6k6WH+SDLSDRtdcURDQWCytSBhZEvdbeLRPgNTmxvTEGcpwwJogLgwPBFxvukwgqAsmFO0jCk5r5je8Y98VkGP4XIPCySsiJlJXsrI6CXH/o4duiE99gTDmS6OW2+xMBRByJbkaXvGbFgRhrnNNG0YNMBhYFzCYEX2QmNLzo4X4a3WA2VhqzTmEIrl9ESsgTyWINu4rQCd8+EYKLlZViY7BL0jlYMslv9JwhIUCRMISZh6NCBpRthY3KUBKydWv67m4WSb3/vVTrMqQ9DHKEeFEmAYrqyQGMP5Qvph2NGWgAT58AIFYtBCQDIn0iFZ1mwQE26TN2bDvg+PiOGXCGWPkrI3RdFuDsEy/FbYXlIhKJriwiclk6LXLdRCiRPQ4HI2UnX50AwMUa6lcPotGF+wCxvCiEGc/9MumAlC82Cm/mrMKTR2jP1LHGUR53u3LTYkpgDFoth8moRET0dIGNqGRaE5mC4kK4T3NKebsX1lushjJWMbY0tBM+7jjMlzjATwYzjFSzSRtoDbrGYgEVQidhOJ90RDlt+OiE35X9eHhOcQKnCy0HEWoW47/Al9htPJbD1XJkGGYPUkJEFDr+ZHkUGXC3kwDeYgeUQN9UOYhBHOKQhN0Pz4ybwYWjA6iA7wK9RU+jtB/PoaIAEjMBsYd1GSnQMhGzBSQwg8+KzVukM6a0e95jdIep3yTydEJ0pHZsyHpPXQAYT0DJO8N2/pf+hhNICvQCTWM93CPuE7v4nnMHNHIpKK4Qp8lSW8K+feuKSGKZIGFWou8eCp8UC7kfouRHj0OBSokr2SSZWkk7MSn3fGHCbwJSkU5+TER6wlE+oOniYBjK4ZsyR5iNwOOGvsUJ3iIBOus2T5SwJDkSuUs4nc+Cn4jEYmB3iVBfjkEwUh7NqSXT2j3wVPd2ozpy1NHeWqDcbIPMuZSqOLHIDHMtuAEtfVTgXBEYZNBT2T+mBE1SjH4I/ltJU6esTLqyq2ecyf8dJWuf3IA8T4sDa5qdoIdyGt+LEmi5tAgHc0OaCBjptzroQNbFdE9OJSUw0xzhBcVJ+hZ1Y8RCp9NmgsvgCVMzKsvyixldU/lzW886JPWrJVciuHV+Fg8Brvd0uoI2NTUQj6HFBH6Q+v9c/cQ2qsgNXL0G+IUf2JmZCmDkpBT5VS5MXm3RLmt2f4QzRItXlS2OYTN6J8x8W8Q0NM/EkdKs+2TMoboowePQZGTraI4fLNcZospbTYpdmWOcvH3uSCrXvjTaGtlI3hXpcLdLzdvgCS7YXpTT1ew+eiqBU+zmgnwERmDMTNUsOeR5OgOE6yVFSA39aBM4CHaempVdlDhCJYdway3DUxtDZdbcVpVTQAp7F/le4S3SaLhmUxXFOcBoxkPuDEcgwkMFVNTkFPtumrMGgiK9EABSMLE7iZRbgIyA8f4s3wmRvsENV6YhJyVwaVV8Tva9asa3i6A53zxq7ULSGJsXJY5ZU1joSHDO4VjfS6cMgAwqAVJJwf/x9llpWcROiO9wAAAABJRU5ErkJggg==";

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then((cache) => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    caches.match(event.request).then((cached) => {
      const network = fetch(event.request)
        .then((response) => {
          if (response && response.status === 200 && response.type === 'basic') {
            const clone = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, clone));
          }
          return response;
        })
        .catch(() => cached);
      return cached || network;
    })
  );
});

// --- Lógica da Lua Nova -----------------------------------------------

function hojeEmSorocaba() {
  // Independente do fuso configurado no aparelho, ancora a data em America/Sao_Paulo.
  const fmt = new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/Sao_Paulo',
    year: 'numeric', month: '2-digit', day: '2-digit'
  });
  return fmt.format(new Date()); // "AAAA-MM-DD"
}

function formatarDataLonga(dataISO) {
  const [ano, mes, dia] = dataISO.split('-').map(Number);
  const meses = ['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'];
  return `${dia} de ${meses[mes - 1]} de ${ano}`;
}

async function verificarLuaNovaHoje() {
  const hoje = hojeEmSorocaba();
  const evento = LUAS_NOVAS.find((l) => l.date === hoje);
  if (!evento) return;

  await self.registration.showNotification('🌑 Lua Nova hoje em Sorocaba', {
    body: `A conjunção ocorre às ${evento.time} (horário de Sorocaba). Céu escuro — ótima noite para observação.`,
    icon: ICON_DATA_URI,
    badge: ICON_DATA_URI,
    tag: `lua-nova-${evento.date}`,
    renotify: false,
    silent: false,
    data: { url: './index.html', date: evento.date },
    vibrate: [80, 40, 80]
  });
}

// Chamado periodicamente pelo navegador (melhor esforço; depende do engajamento
// do site e das políticas de economia de bateria do aparelho).
self.addEventListener('periodicsync', (event) => {
  if (event.tag === 'check-new-moon') {
    event.waitUntil(verificarLuaNovaHoje());
  }
});

// Fallback: alguns navegadores/versões só suportam 'sync' de disparo único.
self.addEventListener('sync', (event) => {
  if (event.tag === 'check-new-moon-once') {
    event.waitUntil(verificarLuaNovaHoje());
  }
});

// A página pede uma verificação imediata sempre que o app é aberto.
self.addEventListener('message', (event) => {
  if (event.data && event.data.type === 'CHECK_TODAY') {
    event.waitUntil(verificarLuaNovaHoje());
  }
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then((clientsArr) => {
      const url = new URL('./index.html', self.registration.scope).href;
      const existing = clientsArr.find((c) => c.url === url);
      if (existing) return existing.focus();
      return self.clients.openWindow(url);
    })
  );
});
