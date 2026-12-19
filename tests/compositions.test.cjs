const {test} = require("node:test");
const assert = require("node:assert/strict");
const read = name => require("node:fs").readFileSync("src/"+name+".jsx","utf8");
test("三条时间轴都在项目入口注册",()=>{
  const clips = [...read("index").matchAll(/useClip\('([A-Za-z]+)',\w+,(\d+)\)/g)].map(m=>[m[1],Number(m[2])]);
  assert.deepEqual(clips,[["TradeInk",122],["Hero",67],["Gift",100]]);
});
test("字体不依赖个人字体包",()=>{
  for(const name of ["index","shared"]) {
    assert.doesNotMatch(read(name),/staticFile\(|\.otf/);
    assert.match(read(name),/local\('/);
  }
});
