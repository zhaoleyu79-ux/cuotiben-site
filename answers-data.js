/* 错题本 · 数学 · 答案与解析（2026-12-13）
 * 按每题对应教材进度给出：高一上（人教A版必修第一册）/ 初三（人教A版九年级）
 * 解析默认在页面中折叠，点击“答案 / 解析”展开。
 */
window.ANSWERS = {

  "P0-M-20261213-01": { grade:"高一上", book:"人教A版 必修第一册（函数与方程）", answerHTML:`
    <div class="akey">（Ⅰ）不动点为 4，−2；（Ⅱ）x₁²+x₂² 的取值范围是 (169/8, +∞)。</div>
    <div class="step"><b>（Ⅰ）</b> 由不动点定义令 f(x)=x：x²−x−8=x，即 x²−2x−8=0，分解得 (x−4)(x+2)=0，所以不动点为 4 和 −2。</div>
    <div class="step"><b>（Ⅱ）</b> 令 g(x)=x：x²−2ax+a²+3=x，整理得
      x²−(2a+1)x+(a²+3)=0。</div>
    <div class="step">有两个不相等的不动点，所以判别式
      Δ=(2a+1)²−4(a²+3)=4a−11&gt;0，得 a&gt;11/4。</div>
    <div class="step">设两根为 x₁，x₂，由韦达定理：
      x₁+x₂=2a+1，x₁x₂=a²+3。</div>
    <div class="step">于是
      x₁²+x₂²=(x₁+x₂)²−2x₁x₂=(2a+1)²−2(a²+3)=2a²+4a−5。</div>
    <div class="step">二次函数 h(a)=2a²+4a−5 的对称轴为 a=−1，在 a&gt;11/4 上单调递增，所以
      h(a)&gt;h(11/4)=2×(11/4)²+4×(11/4)−5=169/8。</div>
    <div class="step">故取值范围为 (169/8, +∞)。</div>
  `},

  "P0-M-20261213-02": { grade:"高一上", book:"人教A版 必修第一册（二次函数零点、一元二次不等式）", answerHTML:`
    <div class="akey">（Ⅰ）a∈(0,1)∪(9,+∞)；（Ⅱ）按 a 分类：a&gt;5 时 x&lt;4−a 或 x&gt;−1；a=5 时 x≠−1；a&lt;5 时 x&lt;−1 或 x&gt;4−a。</div>
    <div class="step"><b>（Ⅰ）</b> f(x)=x²+(a−3)x+a。两个零点都小于 3，需要同时满足：
      ① Δ=(a−3)²−4a=a²−10a+9=(a−1)(a−9)&gt;0，得 a&lt;1 或 a&gt;9；
      ② 对称轴 x=(3−a)/2&lt;3，得 a&gt;−3；
      ③ f(3)=9+3(a−3)+a=4a&gt;0，得 a&gt;0。</div>
    <div class="step">三者取交集：(0,1)∪(9,+∞)。</div>
    <div class="step"><b>（Ⅱ）</b> f(x)&gt;4 即 x²+(a−3)x+a−4&gt;0。因式分解：
      x²+(a−3)x+(a−4)=(x+1)(x+a−4)。</div>
    <div class="step">对应方程的两根为 −1 和 4−a，比较两根大小：
      当 a&gt;5 时，4−a&lt;−1，解为 x&lt;4−a 或 x&gt;−1；
      当 a=5 时，两根相等，(x+1)²&gt;0，解为 x≠−1；
      当 a&lt;5 时，4−a&gt;−1，解为 x&lt;−1 或 x&gt;4−a。</div>
  `},

  "P0-M-20261213-03": { grade:"高一上", book:"人教A版 必修第一册（分段函数、零点个数）", answerHTML:`
    <div class="akey">① (1,4)；② (3,4]。</div>
    <div class="step"><b>①</b> a=2 时，
      f(x)=x−4（x≥2），f(x)=x²−4x+3（x&lt;2）。</div>
    <div class="step">当 x≥2：x−4&lt;0 得 x&lt;4，所以 2≤x&lt;4；
      当 x&lt;2：x²−4x+3&lt;0，即 (x−1)(x−3)&lt;0，得 1&lt;x&lt;3，与 x&lt;2 取交集得 1&lt;x&lt;2。</div>
    <div class="step">合并得解集 (1,4)。</div>
    <div class="step"><b>②</b> 分段求零点：
      x−4=0 得 x=4，需 4≥a；
      x²−4x+3=0 得 x=1 或 x=3，需 1&lt;a 且 3&lt;a。</div>
    <div class="step">要有 3 个不同实根，必须同时取到 1、3、4 三个零点，因此需要 a&gt;3 且 a≤4，即 3&lt;a≤4。</div>
    <div class="step">检验端点：a=4 时零点为 1,3,4 共 3 个；a=3 时 x=3 不属于 x&lt;a，只剩 1,4，不满足。故 a∈(3,4]。</div>
  `},

  "P0-M-20261213-04": { grade:"高一上", book:"人教A版 必修第一册（集合、方程的解集）", answerHTML:`
    <div class="akey">正确的序号是 ①③④。</div>
    <div class="step"><b>①正确：</b> 取 a=1，b=0，c=1，则 A={x|x²+1=0}=∅，所以 A∩B∩C=∅ 可能成立。</div>
    <div class="step"><b>②错误：</b> 取 a=b=c=1，三个方程都是 x²+2x+1=0，A=B=C={−1}，可以相等。</div>
    <div class="step"><b>③正确：</b> 取 a=b=c=0，三个方程都化为 0=0，A=B=C=<b>R</b>，并集为 <b>R</b>。</div>
    <div class="step"><b>④正确（反证）：</b> 若 A=B=C=∅。若 a,b,c 均不为 0，则三个判别式都小于 0：
      b²&lt;ac，c²&lt;ab，a²&lt;bc。三式相乘得 a²b²c²&lt;a²b²c²，矛盾。</div>
    <div class="step">若有系数为 0：例如 a=0，要使 A 为空必须 b=0 且 c≠0，此时 B 化为 2cx=0，有解 x=0，B 非空；a=0，b≠0 时 A 是一次方程，必有实根。其余情况同理。因此三者不可能同时为空，④成立。</div>
  `},

  "P0-M-20261213-05": { grade:"高一上", book:"人教A版 必修第一册（函数零点存在定理）", answerHTML:`
    <div class="akey">选 A。</div>
    <div class="step">零点存在定理的条件是：函数在闭区间 [a,b] 上<b>连续</b>，且 f(a)f(b)&lt;0。本题只给了 f(1)f(2)&lt;0，没有说明连续性，所以不能保证 (1,2) 内一定有零点。</div>
    <div class="step">反例：令 f(1)=−1，f(2)=1，但在 (1,2) 内规定 f(x)=−1（x≤1.5），f(x)=1（x&gt;1.5）。此时 f(1)f(2)&lt;0，而 (1,2) 内没有零点，A 正确。</div>
    <div class="step">B“恰有 1 个”、C“不可能有 2 个”、D“个数为奇数”都默认了连续性，均不一定成立。</div>
    <div class="note">易错点：看到 f(1)f(2)&lt;0 就想用零点存在定理，先检查“连续”是否成立。</div>
  `},

  "P0-M-20261213-06": { grade:"高一上", book:"人教A版 必修第一册（集合的几何表示、二次函数图象）", answerHTML:`
    <div class="akey">选 C。</div>
    <div class="step">由 x²≤y≤−x²+2 得 x²≤2−x²，即 x²≤1，所以 −1≤x≤1。</div>
    <div class="step"><b>求 S 的范围：</b> 区域夹在两条抛物线之间。
      一方面，它包含以 (−1,1)、(1,1)、(0,0)、(0,2) 为顶点的菱形。该菱形面积为 2（两个底为 2、高为 1 的三角形），所以 S&gt;2。</div>
    <div class="step">另一方面，整个区域在矩形 [−1,1]×[0,2] 内，矩形面积为 4，且区域没有铺满矩形，所以 S&lt;4。</div>
    <div class="step">因此 2&lt;S&lt;4，选项中只有 C 的 S&lt;4 与之一致（A 说 S&gt;4，B、D 的 S 条件也不合）。</div>
    <div class="step"><b>求 d：</b> 点 (−1,1) 与 (1,1) 都在 A 中，它们的距离为 2，所以 d≥2，从而 d&gt;√2。C 中“d&gt;√2，S&lt;4”正确。</div>
    <div class="note">不用积分：本题只要求比较大小，用“内接菱形”和“外包矩形”夹逼即可。</div>
  `},

  "P0-M-20261213-07": { grade:"高一上", book:"人教A版 必修第一册（不等式性质）", answerHTML:`
    <div class="akey">选 D。</div>
    <div class="step">ab&gt;0 说明 a，b 同号；又 a&gt;b，所以有两种情况：a&gt;b&gt;0，或 0&gt;a&gt;b（都是负数）。</div>
    <div class="step">A 只在 a,b 都为正时成立，负数情况不成立；
      B 中 a+b&gt;0 在负数情况不成立；
      C：同号时取倒数会反向，a&gt;b 得 1/a&lt;1/b，C 不成立。</div>
    <div class="step">D：无论同为正还是同为负，由 a&gt;b 且同号，取倒数都得 1/a&lt;1/b，D 恒成立。</div>
  `},

  "P0-M-20261213-08": { grade:"高一上", book:"人教A版 必修第一册（集合补集、分式不等式）", answerHTML:`
    <div class="akey">选 C，∁<sub>U</sub>A={1,6,7,8}。</div>
    <div class="step">U={x|x≤8，x∈<b>N</b>*}={1,2,3,4,5,6,7,8}。</div>
    <div class="step">解 (x−2)/(x−6)≤0：分子零点 2，分母零点 6（x≠6）。由符号表，解为 2≤x&lt;6。</div>
    <div class="step">又 x∈<b>N</b>*，所以 A={2,3,4,5}。</div>
    <div class="step">∁<sub>U</sub>A={1,6,7,8}，选 C。</div>
    <div class="note">易错点：x=6 使分母为 0，不能取；x=2 时分子为 0，可以取。</div>
  `},

  "P0-M-20261213-09": { grade:"高一上", book:"人教A版 必修第一册（二次函数建模）", answerHTML:`
    <div class="akey">OH=64/25 m（即 2.56 m）。</div>
    <div class="step">以池中心 O 为原点，水面所在水平线为 x 轴。池半径 8 m，喷头在水池边缘，取右侧喷头为 (8,0)。</div>
    <div class="step">水柱最高点在离池中心 3 m 处、高度 4 m，所以抛物线顶点为 (3,4)。设
      y=a(x−3)²+4。</div>
    <div class="step">代入 (8,0)：0=a(8−3)²+4=25a+4，得 a=−4/25。</div>
    <div class="step">汇合点 H 在 y 轴上，x=0，所以
      OH=y(0)=−4/25×9+4=4−36/25=64/25。</div>
    <div class="step">故 OH=64/25 m。</div>
  `},

  "P0-M-20261213-10": { grade:"高一上", book:"人教A版 必修第一册（二次函数值域）", answerHTML:`
    <div class="akey">值域为 [2,11]。</div>
    <div class="step">f(x)=x²−4x+6=(x−2)²+2，对称轴 x=2，开口向上。</div>
    <div class="step">x=2 在区间 [1,5] 内，所以最小值 f(2)=2。</div>
    <div class="step">端点：f(1)=1−4+6=3，f(5)=25−20+6=11，最大值为 11。</div>
    <div class="step">故值域为 [2,11]。</div>
  `},

  "P0-M-20261213-11": { grade:"高一上", book:"人教A版 必修第一册（一元二次不等式、韦达定理）", answerHTML:`
    <div class="akey">最小值为 1。</div>
    <div class="step">ax²+bx+c≤1 的解集为 [−1,2]，说明二次函数开口向上，a&gt;0，且方程
      ax²+bx+(c−1)=0 的两根为 −1 和 2。</div>
    <div class="step">由韦达定理：
      −1+2=−b/a=1，所以 b=−a；
      (−1)×2=(c−1)/a=−2，所以 c−1=−2a，即 c=1−2a。</div>
    <div class="step">于是
      (b²+c²)/a²=(a²+(1−2a)²)/a²=1+(1/a−2)²。</div>
    <div class="step">因为 a&gt;0，所以 1/a&gt;0，当 1/a=2（即 a=1/2）时取最小值 1。</div>
    <div class="step">故最小值为 1。</div>
  `},

  "P0-M-20261213-12": { grade:"高一上", book:"人教A版 必修第一册（分段函数单调性）", answerHTML:`
    <div class="akey">a∈[−8/3,−2]。</div>
    <div class="step">f(x) 在 <b>R</b> 上单调递减，需要三段条件同时满足。</div>
    <div class="step"><b>① 右段：</b> x&gt;1 时 f(x)=ax−5a 是一次函数，要递减需斜率 a&lt;0。</div>
    <div class="step"><b>② 左段：</b> y=3x²+2(a−1)x+15 开口向上，对称轴 x=−2(a−1)/(2×3)=(1−a)/3。要在 x≤1 上递减，需对称轴在 1 的右侧或重合：
      (1−a)/3≥1，得 a≤−2。</div>
    <div class="step"><b>③ 分界点：</b> 左段在 x=1 的值为 f(1)=3+2(a−1)+15=2a+16；右段当 x→1⁺ 时趋近 a−5a=−4a。要保证整体递减，需
      2a+16≥−4a，得 a≥−8/3。</div>
    <div class="step">取交集：−8/3≤a≤−2，即 [−8/3,−2]。</div>
  `},

  "P0-M-20261213-13": { grade:"高一上", book:"人教A版 必修第一册（二次函数解析式、夹逼）", answerHTML:`
    <div class="akey">f(5)=41。</div>
    <div class="step">把两边都配成顶点式：
      2x²−4x+3=2(x−1)²+1，
      3x²−6x+4=3(x−1)²+1。</div>
    <div class="step">令 h(x)=f(x)−1。由题设
      2(x−1)²≤h(x)≤3(x−1)²。</div>
    <div class="step">又 f 是二次函数，且 h(1)=f(1)−1=0，所以可设
      h(x)=A(x−1)²+B(x−1)。</div>
    <div class="step">令 u=x−1，则 2u²≤Au²+Bu≤3u² 对一切 u 成立。当 u→0 时，两边都趋于 0，夹逼得 B=0。</div>
    <div class="step">于是 h(x)=A(x−1)²，且 2≤A≤3。</div>
    <div class="step">由 f(3)=11：h(3)=10，即 A(3−1)²=4A=10，得 A=5/2（满足 2≤A≤3）。</div>
    <div class="step">所以 f(5)=h(5)+1=(5/2)×16+1=41。</div>
  `},

  "P0-M-20261213-14": { grade:"高一上", book:"人教A版 必修第一册（一次函数值域、恒成立）", answerHTML:`
    <div class="akey">0 个。</div>
    <div class="step">y=(a−5)x+4a−3 是一次函数，在区间 [2,5] 上的最大值、最小值在端点取得：
      y(2)=6a−13，y(5)=9a−28。</div>
    <div class="step">要在区间内既能取到大于 6 的值，又能取到小于 4 的值，需要最大值&gt;6 且最小值&lt;4。</div>
    <div class="step"><b>若 a&gt;5：</b> 函数递增，最大值为 y(5)=9a−28&gt;6 恒成立；最小值为 y(2)=6a−13&lt;4，得 a&lt;17/6，与 a&gt;5 矛盾。</div>
    <div class="step"><b>若 a&lt;5：</b> 函数递减，最大值为 y(2)=6a−13&gt;6，得 a&gt;19/6；最小值为 y(5)=9a−28&lt;4，得 a&lt;32/9。所以
      19/6&lt;a&lt;32/9。</div>
    <div class="step">区间 (19/6,32/9) 约为 (3.17,3.56)，其中没有整数。a=5 时 y=17 为常数，也不能取到小于 4 的值。</div>
    <div class="step">故整数 a 的个数为 0。</div>
    <div class="note">这题考的是“端点最值 + 区间内无整数”的陷阱，答案不是常见的 1 个。</div>
  `},

  "P0-M-20261213-15": { grade:"高一上", book:"人教A版 必修第一册（二次函数图象与性质）", answerHTML:`
    <div class="akey">正确的结论是 ①②③。</div>
    <div class="step">抛物线开口向下，a&lt;0；与 x 轴交于 (−1,0) 和 (m,0)，2≤m≤3。</div>
    <div class="step"><b>①</b> 由根与系数关系：
      b=−a(m−1)，c=−am。因 a&lt;0，m−1&gt;0，m&gt;0，所以 b&gt;0，c&gt;0，故 bc&gt;0，①正确。</div>
    <div class="step"><b>②</b> c=−am，m∈[2,3]。a&lt;0 时 −am 随 m 增大而减小，所以
      −3a≤c≤−2a，即 −2a≤c≤−3a，②正确。</div>
    <div class="step"><b>③</b> m=3 时两根为 −1,3，对称轴 x=1。对 A(t,y₁)、B(t+2,y₂)，
      y₁&lt;y₂ ⇔ |t−1|&gt;|t+1| ⇔ (t−1)²&gt;(t+1)² ⇔ t&lt;0，③正确。</div>
    <div class="step"><b>④</b> f(x)=a(x+1)(x−m)，最大值在对称轴 x=(m−1)/2 处：
      f<sub>max</sub>=−a(m+1)²/4。方程 f(x)=−5a 有实根需
      −a(m+1)²/4≥−5a，即 (m+1)²≥20，m≥2√5−1≈3.47，与 m≤3 矛盾，④错误。</div>
    <div class="step"><b>⑤</b> 不等式化为 ax²+ax+c&gt;0。因 a&lt;0，除以 a 得 x²+x−m&lt;0。x=−1 时左边 =−m&lt;0，说明 −1 满足不等式，与“−1&lt;x&lt;0”矛盾，⑤错误。</div>
  `},

  "P0-M-20261213-16": { grade:"初三", book:"人教A版 九年级（旋转、全等与相似）", answerHTML:`
    <div class="akey">（1）BG=√2；（2）BE−AB=√2·BG，即 BG=(√2/2)(BE−AB)。</div>
    <div class="step"><b>建系：</b> 设 B(0,0)，A(0,a)，C(a,0)，D(a,a)，E(e,0)（E 在射线 BC 上）。则 AE=(e,−a)。</div>
    <div class="step">把 AE 绕 A 逆时针旋转 135° 得 AF。可验证
      F=((a−e)/√2, a+(a+e)/√2)。
      验证：AF²=((a−e)²+(a+e)²)/2=a²+e²=AE²，且由数量积可得 ∠FAE=135°，符合旋转定义。</div>
    <div class="step">因 BC 在 x 轴上，FG⊥BC，所以 G 与 F 横坐标相同：
      G=((a−e)/√2, 0)。</div>
    <div class="step">于是
      BG=|(a−e)/√2|=(e−a)/√2=(BE−AB)/√2（第二问 e&gt;a）。</div>
    <div class="step"><b>（1）</b> E 与 B 重合，e=0，AB=a=2：
      BG=(2−0)/√2=√2。</div>
    <div class="step"><b>（2）</b> 由上式得
      √2·BG=BE−AB，即 BG=(√2/2)(BE−AB)。</div>
    <div class="note">也可用“旋转 90° 再转 45°”构造全等三角形；本题用坐标法最直接。</div>
  `},

  "P0-M-20261213-17": { grade:"初三", book:"人教A版 九年级（旋转、轴对称、一次函数）", answerHTML:`
    <div class="akey">（1）① D；② 135°≤α≤180°；（2）10√3−20≤t≤12−6√3。</div>
    <div class="step"><b>（1）①</b> 绕 O 顺时针旋转 90°：(x,y)→(y,−x)。
      A(2,2)→(2,−2)，B(0,3)→(3,0)。
      再关于 y 轴对称：(x,y)→(−x,y)，得 A′(−2,−2)，B′(−3,0)。</div>
    <div class="step">而 M 的两端点 (2,2)、(0,3) 关于直线 y=−x 对称后正好是 (−2,−2)、(−3,0)，所以 M 与 N 关于 y=−x 对称，选 D。</div>
    <div class="step"><b>②</b> 先绕 O 顺时针旋转 α，再关于 y=x 对称（即交换横纵坐标）。</div>
    <div class="step">A(2,2) 的极角为 45°，旋转后为 45°−α，关于 y=x 对称后极角变为 90°−(45°−α)=45°+α；
      B(0,3) 的极角为 90°，同理变为 α。</div>
    <div class="step">所以 N 是两端极角分别为 α 和 α+45° 的线段。要与 x 轴负半轴（极角 180°）有公共点，需
      α≤180°≤α+45°，即 135°≤α≤180°。</div>
    <div class="step"><b>（2）</b> 直线 x=0 绕 (0,t) 逆时针旋转 30°，得到过 (0,t)、倾斜角 120° 的直线：
      l: y=−√3x+t。</div>
    <div class="step">先绕 O 顺时针旋转 120°，再关于 l 对称。化简可得变换
      (x,y)↦(x+(√3/2)t, −y+t/2)。</div>
    <div class="step">C(t,t/2+1)，D(t+2,t/2+2)，代入得
      C′=(t(1+√3/2),−1)，D′=(t(1+√3/2)+2,−2)。</div>
    <div class="step">所以 N 是 y 从 −1 到 −2、x 从 a 到 a+2 的线段，其中 a=t(1+√3/2)。</div>
    <div class="step">正方形 EFGH 为 −3≤x≤3，−3≤y≤3。N 的 y 坐标已在范围内，只需 x 范围与 [−3,3] 相交：
      −5≤a≤3。</div>
    <div class="step">解 −5≤t(1+√3/2)≤3，得
      −10/(2+√3)≤t≤6/(2+√3)，即 10√3−20≤t≤12−6√3。</div>
  `},

  "P0-M-20261213-18": { grade:"高一上", book:"人教A版 必修第一册（不等式组、空集）", answerHTML:`
    <div class="akey">a≥1，即 [1,+∞)。</div>
    <div class="step">第一个不等式：2x−1≤x，得 x≤1。</div>
    <div class="step">第二个不等式：x−a&gt;0，得 x&gt;a。</div>
    <div class="step">不等式组无实数解，就是区间 (a,+∞) 与 (−∞,1] 没有交集，因此 a≥1。</div>
    <div class="step">故 a∈[1,+∞)。</div>
  `},

  "P0-M-20261213-19": { grade:"高一上", book:"人教A版 必修第一册（绝对值不等式、空集）", answerHTML:`
    <div class="akey">a≤3，即 (−∞,3]。</div>
    <div class="step">由绝对值的几何意义，|x+1|+|x+4| 表示数轴上点 x 到 −1 和 −4 的距离之和。</div>
    <div class="step">当 x 在 −4 与 −1 之间时，距离之和最小，最小值为 |−1−(−4)|=3。</div>
    <div class="step">所以 |x+1|+|x+4|≥3 恒成立，不等式 |x+1|+|x+4|&lt;a 有解当且仅当 a&gt;3。</div>
    <div class="step">解集为空集，则 a≤3。</div>
  `},

  "P0-M-20261213-20": { grade:"初三", book:"人教A版 九年级（矩形、相似、面积）", answerHTML:`
    <div class="akey">正确的结论是 ①②③。</div>
    <div class="step"><b>先定比例：</b> 设 AB=a，AD=b。因为 BE⊥AC，且 AB⊥BC，可得
      △ABE∽△BCA，所以 AB/BC=AE/AB。</div>
    <div class="step">E 是 AD 中点，AE=b/2，BC=b，所以
      a/b=(b/2)/a，得 b²=2a²，即 AD=√2·AB。</div>
    <div class="step">取 AB=1，AD=√2，建系：A(0,0)，B(1,0)，C(1,√2)，D(0,√2)，E(0,√2/2)。</div>
    <div class="step">BE 与 AC 的交点 F=(1/3,√2/3)。</div>
    <div class="step"><b>①</b> AF⊥BE，且 AE⊥AB，所以 △AEF 与 △BAF 都是直角三角形，且 ∠EAF=∠ABF，故 △AEF∽△BAF，①正确。</div>
    <div class="step"><b>②</b> AC=√(1+2)=√3，AF=√(1/9+2/9)=√3/3，所以 AC=3AF，②正确。</div>
    <div class="step"><b>③</b> EF=1/√6，BE=√(1+1/2)=√(3/2)，所以
      EF·BE=1/2。又 AD²/4=2/4=1/2，③正确。</div>
    <div class="step"><b>④</b> 计算面积：
      S<sub>BFC</sub>=1/2×BC×2/3=√2/3；
      S<sub>CDEF</sub>=5√2/12。
      所以 S<sub>CDEF</sub>/S<sub>BFC</sub>=5/4，不是 5/3，④错误。</div>
  `},

  "P0-M-20261213-21": { grade:"高一上", book:"人教A版 必修第一册（函数奇偶性、单调性）", answerHTML:`
    <div class="akey">x+y=3。</div>
    <div class="step">令 u=x−1，v=y−2，f(t)=t⁵+2026t。</div>
    <div class="step">f(t) 是奇函数：f(−t)=−t⁵−2026t=−f(t)；且 f(t) 在 <b>R</b> 上严格递增（t⁵ 与 2026t 都递增，负半轴由奇对称性得到）。</div>
    <div class="step">题设化为
      f(u)=1030，f(v)=−1030=−f(u)=f(−u)。</div>
    <div class="step">由 f 严格递增（一一对应），得 u=−v，即
      x−1=−(y−2)。</div>
    <div class="step">整理得 x+y=3。</div>
    <div class="note">关键：指数为奇数时 f(t)=t⁵+2026t 是奇函数；“同构 + 单调”是这类题的固定解法。</div>
  `},

  "P0-M-20261213-22": { grade:"高一上", book:"人教A版 必修第一册（集合、子集链）", answerHTML:`
    <div class="akey">正确的结论是 ②③④。</div>
    <div class="step"><b>①错误：</b> 子集链中相邻两个集合满足 A<sub>i</sub>⊆A<sub>i+1</sub> 且互不相同。若元素个数相等，则只能相等，矛盾；所以元素个数必须严格递增。</div>
    <div class="step"><b>②正确：</b> 链中有 k=n+1 个互不相同的集合，且每一步都真包含，元素个数严格递增。n 元集合的子集元素个数只能是 0,1,…,n，共 n+1 个值，所以最后一个集合含 n 个元素，即 A<sub>k</sub>=S。</div>
    <div class="step"><b>③正确：</b> n=3 时 S 共有 2³=8 个子集。每条长度为 3 的子集链含 3 个集合，3 条链共占 9 个位置；若没有重复集合，需要 9 个不同子集，但只有 8 个，矛盾。故必有两链含相同集合。</div>
    <div class="step"><b>④正确：</b> n=4 时，先构造 4 条互不重复的链：
      {1}⊂{1,2}⊂{1,2,3}，
      {2}⊂{2,4}⊂{1,2,4}，
      {3}⊂{1,3}⊂{1,3,4}，
      {4}⊂{3,4}⊂{2,3,4}。
      所以 m≥4。</div>
    <div class="step">再证 m≤4：若 m=5，其中至多一条链含 ∅；其余至少 4 条链不含 ∅。不含 ∅ 的长度 3 链只能按元素个数 (1,2,3) 递增（因为只有 1,2,3 三个非零层），这样的链必须用单元素集和三元素集。4 条这样的链会用完全部 4 个单元素集和全部 4 个三元素集，剩下的含 ∅ 的链就找不到可用的单元素集或三元素集，矛盾。故 m 的最大值为 4。</div>
  `},

  "P0-M-20261213-23": { grade:"高一上", book:"人教A版 必修第一册（方程与不等式）", answerHTML:`
    <div class="akey">（Ⅰ）x=1 或 x=−2；（Ⅱ）−1&lt;x&lt;3/2；（Ⅲ）x=(7+√17)/2；（Ⅳ）[−1,0)∪[1,+∞)。</div>
    <div class="step"><b>（Ⅰ）</b> 2(x−1)=(x+4)(x−1)，移项：
      (x−1)[2−(x+4)]=0，即 (x−1)(−x−2)=0，所以 x=1 或 x=−2。</div>
    <div class="step"><b>（Ⅱ）</b> 2x²−x−3&lt;0，分解 (2x−3)(x+1)&lt;0，得 −1&lt;x&lt;3/2。</div>
    <div class="step"><b>（Ⅲ）</b> √(1+x)=x−3，先要求 x−3≥0，即 x≥3。两边平方：
      1+x=(x−3)²=x²−6x+9，
      整理 x²−7x+8=0，解得 x=(7±√17)/2。</div>
    <div class="step">其中 (7−√17)/2≈1.44&lt;3，舍去；x=(7+√17)/2≈5.56 满足 x≥3。</div>
    <div class="step"><b>（Ⅳ）</b> (x−1)(x+1)/x≥0，即 (x²−1)/x≥0。零点为 −1,0,1，用穿根法：
      在 [−1,0) 上分子≤0、分母&lt;0，商≥0；
      在 (0,1) 上商&lt;0；
      在 [1,+∞) 上商≥0。</div>
    <div class="step">所以解集为 [−1,0)∪[1,+∞)。</div>
  `},

  "P0-M-20261213-24": { grade:"高一上", book:"人教A版 必修第一册（集合、二次方程、子集）", answerHTML:`
    <div class="akey">（Ⅰ）a=1；（Ⅱ）a≤−7 或 a=−5。</div>
    <div class="step">先解 A：x²−8x+12=0，得 (x−2)(x−6)=0，所以 A={2,6}。</div>
    <div class="step"><b>（Ⅰ）</b> A∩B={2}，所以 2∈B：
      4+4(a+1)+a²−13=0，即 a²+4a−5=0，得 a=1 或 a=−5。</div>
    <div class="step">检验：a=−5 时 B={2,6}，A∩B={2,6}，不合；a=1 时 B={−6,2}，A∩B={2}，符合。故 a=1。</div>
    <div class="step"><b>（Ⅱ）</b> B⊆A={2,6}。</div>
    <div class="step">① B=∅：判别式 Δ=4(a+1)²−4(a²−13)=8a+56&lt;0，得 a&lt;−7。</div>
    <div class="step">② B≠∅：B 的根只能从 {2,6} 中取。
      若 B={6}（重根），则 −2(a+1)=12，得 a=−7，此时 B={6}，符合；
      若 B={2,6}，则根和 −2(a+1)=8，得 a=−5，且根积 a²−13=12，a=±5，取 a=−5；
      B={2} 不可能（会推出根积矛盾）。</div>
    <div class="step">合并：a≤−7 或 a=−5。</div>
  `},

  "P0-M-20261213-25": { grade:"高一上", book:"人教A版 必修第一册（二次函数、判别式、韦达定理）", answerHTML:`
    <div class="akey">（Ⅰ）证明见下；（Ⅱ）x₁²+x₂²=12，分式值为 1/2；（Ⅲ）见下。</div>
    <div class="step"><b>（Ⅰ）</b> 判别式
      Δ=(3a−1)²−4(2a²−3a−3)
      =9a²−6a+1−8a²+12a+12
      =a²+6a+13=(a+3)²+4&gt;0。
      所以对任意 a，方程恒有两不等实根。</div>
    <div class="step"><b>（Ⅱ）</b> a=1 时 f(x)=x²+2x−4。设两根 x₁,x₂，则
      x₁+x₂=−2，x₁x₂=−4。</div>
    <div class="step">x₁²+x₂²=(x₁+x₂)²−2x₁x₂=4+8=12。</div>
    <div class="step">分式：
      (x₁x₂−x₂)/(x₁x₂+2x₁)=x₂(x₁−1)/[x₁(x₂+2)]。
      由 x₂=−2−x₁ 与 x₁x₂=−4，分子 =−4−x₂=x₁−2，分母 =−4+2x₁=2(x₁−2)，所以值为 1/2。</div>
    <div class="step"><b>（Ⅲ）</b> f(x)≥−1 即
      x²+(3a−1)x+2a²−3a−2≥0。
      分解：
      (x+2a+1)(x+a−2)≥0。</div>
    <div class="step">两根为 −2a−1 和 2−a，比较大小：2−a−(−2a−1)=a+3。</div>
    <div class="step">当 a&gt;−3 时，2−a&gt;−2a−1，解为 x≤−2a−1 或 x≥2−a；
      当 a=−3 时，两根都为 5，不等式化为 (x−5)²≥0，解为全体实数；
      当 a&lt;−3 时，2−a&lt;−2a−1，解为 x≤2−a 或 x≥−2a−1。</div>
  `},

  "P0-M-20261213-26": { grade:"高一上", book:"人教A版 必修第一册（方程解的个数）", answerHTML:`
    <div class="akey">选 D：解的个数与 m、n 都无关（恒为 1 个）。</div>
    <div class="step">令 t = x − m，方程化为 t·|t| = n。</div>
    <div class="step">分三种情况看 n：
      ① n &gt; 0：t 必须为 t &gt; 0，于是 t² = n，t = √n（唯一）；
      ② n = 0：t·|t| = 0，得 t = 0（唯一）；
      ③ n &lt; 0：t 必须为 t &lt; 0，于是 −t² = n，t = −√(−n)（唯一）。</div>
    <div class="step">无论 n 取什么实数，t 都恰好有一个解；每个 t 对应唯一的 x = t + m。</div>
    <div class="step">所以方程恒有且只有 1 个实数解，与 m、n 都无关，选 D。</div>
  `},
  "P0-M-20261213-27": { grade:"高一上", book:"人教A版 必修第一册（一元二次不等式、根与系数）", answerHTML:`
    <div class="akey">选 A。</div>
    <div class="step">不等式整理为
      ax²−2ax−3a−2&gt;0。
      解集是区间 (x₁,x₂)，说明 a&lt;0（开口向下，大于 0 在两根之间）。</div>
    <div class="step">对应方程的两根为 x₁,x₂，由韦达定理
      x₁+x₂=−(−2a)/a=2，所以 A 正确。</div>
    <div class="step">x₁x₂=(−3a−2)/a=−3−2/a。因 a&lt;−1/2，−2/a∈(0,4)，所以 x₁x₂∈(−3,1)，B、D 错误。</div>
    <div class="step">x₂−x₁=√Δ/|a|，Δ=4a²−4a(−3a−2)=16a²+8a，
      x₂−x₁=√(16+8/a)&lt;4（因 a&lt;−1/2 时 8/a∈(−16,0)），C 错误。</div>
  `},

  "P0-M-20261213-28": { grade:"高一上", book:"人教A版 必修第一册（二次函数零点、弦长）", answerHTML:`
    <div class="akey">选 A，即 m∈(−∞,−1)∪(0,1/8]。</div>
    <div class="step">f(x)=x²−2mx−m 与 x 轴有两个交点，判别式
      Δ=4m²+4m=4m(m+1)&gt;0，得 m&lt;−1 或 m&gt;0。</div>
    <div class="step">两交点横坐标之差即 |AB|=√Δ=2√(m²+m)。</div>
    <div class="step">条件 |AB| ≤ |2m−1|，两边都非负，平方得
      4(m²+m) ≤ (2m−1)² = 4m²−4m+1。</div>
    <div class="step">两边消去 4m²：4m ≤ −4m+1，即 8m ≤ 1，m ≤ 1/8。</div>
    <div class="step">与 Δ&gt;0 取交集：m&lt;−1 或 0&lt;m≤1/8，即 (−∞,−1)∪(0,1/8]，选 A。</div>
    <div class="note">易错：忘记 Δ&gt;0 的限制就会错选 B；m=1/8 时 Δ=9/16&gt;0，可以取到。</div>
  `},
  "P0-M-20261213-29": { grade:"高一上", book:"人教A版 必修第一册（二次函数最值、对称性）", answerHTML:`
    <div class="akey">选 D，正确结论有 4 个。</div>
    <div class="step">f(x)=a(x−x₀)²+k，a&gt;0，k=f(x₀)。</div>
    <div class="step"><b>①</b> f(m)=f(n) 且 m≠n，由对称性 m+n=2x₀，所以 m−x₀=x₀−n，①正确。</div>
    <div class="step"><b>②</b> p+q=m+n=2x₀，则 p,q 也关于 x₀ 对称，所以 f(p)=f(q)，②正确。</div>
    <div class="step"><b>③</b> f(m)=f(x₀)+1 得 a(m−x₀)²=1，所以 |m−x₀|=1/√a，|m−n|=2/√a。
      f(x)=0 时 a(x−x₀)²=−k=2，所以 |x₁−x₂|=2√(2/a)&gt;2/√a，③正确。</div>
    <div class="step"><b>④</b> 由③的过程直接得 |m−n|=2/√a，④正确。</div>
    <div class="step">四个结论都正确，选 D。</div>
  `},

  "P0-M-20261213-30": { grade:"高一上", book:"人教A版 必修第一册（集合元素互异性）", answerHTML:`
    <div class="akey">a=1。</div>
    <div class="step">集合 {0,a²} 中元素互异，所以 a²≠0，即 a≠0。</div>
    <div class="step">又 a∈{0,a²}，且 a≠0，所以只能 a=a²，即 a²−a=0，a(a−1)=0。</div>
    <div class="step">结合 a≠0，得 a=1。</div>
    <div class="note">若允许把 {0,0} 写成 {0}，a=0 也满足“0∈{0}”，但按集合元素互异性的常规约定，本题取 a=1。</div>
  `},

  "P0-M-20261213-31": { grade:"高一上", book:"人教A版 必修第一册（集合运算、Venn 图）", answerHTML:`
    <div class="akey">[1,+∞)。</div>
    <div class="step">A={x|−3&lt;x&lt;1}=(−3,1)，B=[0,+∞)。</div>
    <div class="step">图中阴影是 B 中不属于 A 的部分，即 B\\A。</div>
    <div class="step">B\\A=[0,+∞)∩((−∞,−3]∪[1,+∞))=[1,+∞)。</div>
    <div class="step">故阴影部分对应的集合为 [1,+∞)。</div>
  `},

  "P0-M-20261213-32": { grade:"高一上", book:"人教A版 必修第一册（集合、真子集）", answerHTML:`
    <div class="akey">选 C，3 个。</div>
    <div class="step">A={1,2} 有 2 个元素，子集共有 2²=4 个：∅，{1}，{2}，{1,2}。</div>
    <div class="step">真子集是除去 A 本身的子集，共 4−1=3 个。</div>
  `},

  "P0-M-20261213-33": { grade:"高一上", book:"人教A版 必修第一册（集合基数、并集）", answerHTML:`
    <div class="akey">选 B，8。</div>
    <div class="step">card(A∪B)=card(A)+card(B)−card(A∩B)=4+6−card(A∩B)=10−card(A∩B)。</div>
    <div class="step">交集元素个数满足 0≤card(A∩B)≤4，所以
      6≤card(A∪B)≤10。</div>
    <div class="step">选项中只有 8 在这个范围内，选 B。</div>
  `},

  "P0-M-20261213-34": { grade:"高一上", book:"人教A版 必修第一册（根式、绝对值、韦达定理）", answerHTML:`
    <div class="akey">选 C，−102 或 2。</div>
    <div class="step">两个非负数之和为 0，所以各自为 0：
      a²−10a−1=0，b²−10b−1=0。</div>
    <div class="step">因此 a,b 都是方程 t²−10t−1=0 的根，两根为 5±√26。</div>
    <div class="step">a/b+b/a=(a²+b²)/(ab)。</div>
    <div class="step">若 a,b 是两根（不相等）：a+b=10，ab=−1，原式 =(100+2)/(−1)=−102。</div>
    <div class="step">若 a=b（取同一个根，非零）：原式 =1+1=2。</div>
    <div class="step">所以可能值为 −102 或 2，选 C。</div>
  `},

  "P0-M-20261213-35": { grade:"初三", book:"人教A版 九年级（平行线分线段成比例、相似三角形）", answerHTML:`
    <div class="akey">AE/AC=2/5；S<sub>四边形DBCE</sub>=21。</div>
    <div class="step">DE∥BC，所以 △ADE∽△ABC，对应边成比例：
      AE/AC=AD/AB。</div>
    <div class="step">AD=4，BD=6，所以 AB=10，
      AE/AC=4/10=2/5。</div>
    <div class="step">相似比 k=AD/AB=2/5，面积比 k²=4/25。</div>
    <div class="step">S<sub>△ADE</sub>=4，所以 S<sub>△ABC</sub>=4÷(4/25)=25。</div>
    <div class="step">S<sub>四边形DBCE</sub>=S<sub>△ABC</sub>−S<sub>△ADE</sub>=25−4=21。</div>
  `},

  "P0-M-20261213-36": { grade:"初三", book:"人教A版 九年级（平行线分线段成比例）", answerHTML:`
    <div class="akey">正确的序号是 ①②④。</div>
    <div class="step">l₁∥l₂∥l₃，两条截线分别交于 A,D,F 和 B,C,E。由平行线分线段成比例：</div>
    <div class="step"><b>①</b> AD/DF=BC/CE，正确。</div>
    <div class="step"><b>②</b> 由①交叉相乘 AD·CE=DF·BC，即 AD/BC=DF/CE，正确。</div>
    <div class="step"><b>④</b> AF/AD=(AD+DF)/AD=1+DF/AD；
      BE/BC=(BC+CE)/BC=1+CE/BC。
      由① DF/AD=CE/BC，所以 AF/AD=BE/BC，正确。</div>
    <div class="step"><b>③</b> 平行线分线段成比例只保证“同一条截线上的对应线段成比例”，不能把不同截线上的 AB、CD、EF 混搭成 AB/CD=CD/EF；一般不成比例，③错误。</div>
  `},

  "P0-M-20261213-37": { grade:"初三", book:"人教A版 九年级（反比例函数、中心对称）", answerHTML:`
    <div class="akey">k=−4。</div>
    <div class="step">设 A(p,2/p)。因为 AC 过 O，且 A,C 都在 y=2/x 上，所以 C=−A=(−p,−2/p)。</div>
    <div class="step">AD∥y 轴，所以 D 与 A 横坐标相同，D=(p,k/p)。又 B,D 关于 O 对称，所以 B=(−p,−k/p)。</div>
    <div class="step">四边形 ABCD 的对角线 AC、BD 都过 O，O 是中心，面积可用坐标叉积：
      S=2|x<sub>A</sub>y<sub>B</sub>−x<sub>B</sub>y<sub>A</sub>|。</div>
    <div class="step">代入：
      x<sub>A</sub>y<sub>B</sub>−x<sub>B</sub>y<sub>A</sub>=p(−k/p)−(−p)(2/p)=−k+2。</div>
    <div class="step">所以 S=2|2−k|=12，得 |2−k|=6，k=−4 或 k=8。</div>
    <div class="step">图中 y=k/x 位于第二、四象限，k&lt;0，故 k=−4。</div>
  `},

  "P0-M-20261213-38": { grade:"初三", book:"人教A版 九年级（反比例函数、一次函数、二次函数综合）", answerHTML:`
    <div class="akey">（1）③；（2）−1/2≤m≤1/2。</div>
    <div class="step">“近轴点”即图象上满足 |x|≤1 且 |y|≤1 的点。</div>
    <div class="step"><b>（1）</b> ① y=−x+3，当 |x|≤1 时 y∈[2,4]，|y|&gt;1，不存在；
      ② y=2/x，要 |y|≤1 需 |x|≥2，与 |x|≤1 矛盾，不存在；
      ③ y=−x²+2x−1=−(x−1)²，取 x=1 得 y=0，点 (1,0) 是近轴点。故填 ③。</div>
    <div class="step"><b>（2）</b> y=mx−3m=m(x−3)。当 x∈[−1,1] 时，|x−3|∈[2,4]。</div>
    <div class="step">要存在 x 使 |y|=|m|·|x−3|≤1，只需最小值 2|m|≤1，即 |m|≤1/2。</div>
    <div class="step">所以 m∈[−1/2,1/2]。</div>
  `},

  "P0-M-20261213-39": { grade:"高一上", book:"人教A版 必修第一册（一元二次不等式、整数解）", answerHTML:`
    <div class="akey">选 B，a∈[1/6,1/5)∪(1,+∞)。</div>
    <div class="step">因式分解：
      ax²−(3a+1)x+3=(x−3)(ax−1)。</div>
    <div class="step">不等式为 (x−3)(ax−1)&lt;0。</div>
    <div class="step"><b>a&gt;0 时：</b>
      若 1/a&lt;3（a&gt;1/3），解为 (1/a,3)。要恰有 2 个整数解，需 1/a&lt;1，即 a&gt;1，此时整数解为 1,2；a=1 时只有 2，不合。
      若 1/a&gt;3（0&lt;a&lt;1/3），解为 (3,1/a)。要恰有 2 个整数解，需 5&lt;1/a≤6，即 1/6≤a&lt;1/5。</div>
    <div class="step"><b>a=0 或 a&lt;0：</b> 解集为无限区间，整数解不止 2 个，不合。</div>
    <div class="step">合并得 [1/6,1/5)∪(1,+∞)，选 B。</div>
  `},

  "P0-M-20261213-40": { grade:"高一上", book:"人教A版 必修第一册（集合、真子集）", answerHTML:`
    <div class="akey">15。</div>
    <div class="step">A={x∈<b>N</b> | 12/(x+3)∈<b>N</b>}。</div>
    <div class="step">12 的正因数有 1,2,3,4,6,12，所以 x+3 只能取这些值：
      x=−2,−1,0,1,3,9。</div>
    <div class="step">又 x∈<b>N</b>，取 x=0,1,3,9，所以 A 有 4 个元素。</div>
    <div class="step">真子集个数为 2⁴−1=15。</div>
  `},

  "P0-M-20261213-41": { grade:"高一上", book:"人教A版 必修第一册（含参一元二次不等式、分类讨论）", answerHTML:`
    <div class="akey">按 a 分类：<br>
      a=0 时 A=(−∞,−1)；<br>
      a&gt;0 时 A=(−∞,−1)∪(1/a,+∞)；<br>
      −1&lt;a&lt;0 时 A=(1/a,−1)；<br>
      a=−1 时 A=∅；<br>
      a&lt;−1 时 A=(−1,1/a)。</div>
    <div class="step">因式分解：
      ax²+(a−1)x−1=(x+1)(ax−1)。</div>
    <div class="step">不等式为 (x+1)(ax−1)&gt;0。</div>
    <div class="step"><b>a=0：</b> 化为 −(x+1)&gt;0，即 x&lt;−1，A=(−∞,−1)。</div>
    <div class="step"><b>a&gt;0：</b> 两根为 −1 和 1/a，且 1/a&gt;−1，开口向上，解为 x&lt;−1 或 x&gt;1/a。</div>
    <div class="step"><b>a&lt;0：</b> 开口向下，大于 0 在两根之间，根为 −1 和 1/a。
      a&lt;−1 时 −1&lt;1/a&lt;0，解为 (−1,1/a)；
      a=−1 时两根重合，化为 −(x+1)²&gt;0，无解；
      −1&lt;a&lt;0 时 1/a&lt;−1，解为 (1/a,−1)。</div>
  `},

  "P0-M-20261213-42": { grade:"高一上", book:"人教A版 必修第一册（二次函数、点的纵坐标符号）", answerHTML:`
    <div class="akey">选 C，(3/8,1]。</div>
    <div class="step">配方：y=mx²−4mx−12=m(x−2)²−4m−12，对称轴 x=2。</div>
    <div class="step">代入四个点的横坐标：
      a=y(−4)=16m+16m−12=32m−12；
      b=y(−2)=4m+8m−12=12m−12；
      c=y(1)=m−4m−12=−3m−12；
      d=y(3)=9m−12m−12=−3m−12。</div>
    <div class="step">注意 c=d 恒成立（C、D 关于对称轴 x=2 对称）：C、D 要么同时在 x 轴上方，要么同时不在，不可能“只有 C 或 D 一个”在上方。</div>
    <div class="step"><b>m=0：</b>y=−12，四个点都在 x 轴下方，0 个，不合。</div>
    <div class="step"><b>m&lt;0：</b>a=32m−12&lt;0，b=12m−12&lt;0；c=d=−3m−12 只在 m&lt;−4 时为正，此时 C、D 两个都在上方，不合。</div>
    <div class="step"><b>m&gt;0：</b>c=d=−3m−12&lt;0 恒成立，只需 A、B 中恰有一个在 x 轴上方：
      a&gt;0 ⇔ 32m−12&gt;0 ⇔ m&gt;3/8；
      b&gt;0 ⇔ 12m−12&gt;0 ⇔ m&gt;1。</div>
    <div class="step">恰有一个为正 ⇔ a&gt;0 且 b≤0 ⇔ 3/8&lt;m≤1。
      检验端点：m=3/8 时 a=0（在 x 轴上，不算上方），不合；m=1 时 b=0、a&gt;0，恰有 A 一个在上方，符合。</div>
    <div class="step">所以 m∈(3/8,1]，选 C。</div>
  `},
  "P0-M-20261213-43": { grade:"高一上", book:"人教A版 必修第一册（二次函数零点、区间零点）", answerHTML:`
    <div class="akey">m∈(−3,0]∪{1}。</div>
    <div class="step">f(x)=x²−2x+m=(x−1)²+m−1，对称轴 x=1 在 (0,3) 内。</div>
    <div class="step"><b>m=1：</b> f(x)=(x−1)²，零点 x=1（重根），在区间内恰有一个零点，符合。</div>
    <div class="step"><b>m&lt;1：</b> 两个零点为 x=1±√(1−m)。
      右零点 1+√(1−m) 在 (0,3) 内需 √(1−m)&lt;2，即 m&gt;−3；
      左零点 1−√(1−m) 要在区间外（≤0），需 √(1−m)≥1，即 m≤0。</div>
    <div class="step">所以当 −3&lt;m≤0 时，恰有一个零点在 (0,3) 内（m=0 时左零点为 0，不在开区间内）。</div>
    <div class="step"><b>m&gt;1：</b> 最小值 m−1&gt;0，图象在 x 轴上方，无零点。</div>
    <div class="step">合并得 m∈(−3,0]∪{1}。</div>
  `},

  "P0-M-20261213-44": { grade:"高一上", book:"人教A版 必修第一册（一次函数零点、参数范围）", answerHTML:`
    <div class="akey">选 B，a∈(−∞,−2)∪(1,+∞)。</div>
    <div class="step">令 y=0：
      (2a−1)x+a−3=0，得 x=(3−a)/(2a−1)（a≠1/2）。</div>
    <div class="step">零点要在 (−1,2) 内：
      −1&lt;(3−a)/(2a−1)&lt;2。</div>
    <div class="step"><b>a&gt;1/2：</b> 分母为正，去分母得
      −(2a−1)&lt;3−a 且 3−a&lt;2(2a−1)。
      第一式恒成立；第二式得 3−a&lt;4a−2，即 a&gt;1。</div>
    <div class="step"><b>a&lt;1/2：</b> 分母为负，去分母变号，得
      a&lt;−2 且 a&lt;1，即 a&lt;−2。</div>
    <div class="step">a=1/2 时函数为常数，无零点。</div>
    <div class="step">故 a∈(−∞,−2)∪(1,+∞)，选 B。</div>
  `},

  "P0-M-20261213-45": { grade:"高一上", book:"人教A版 必修第一册（数表、操作变换、不变量）", answerHTML:`
    <div class="akey">（Ⅰ）操作后为 [[1,1],[0,0]]；（Ⅱ）一种步骤：M(2,2)，再 M(3,1)、M(3,2)、M(3,3)，最终第 3 行为 0,0,0；（Ⅲ）是，任意初始表格均可解。</div>
    <div class="step"><b>（Ⅰ）</b> 原表：
      第一行 1,0；第二行 1,0。</div>
    <div class="step">M(1,2) 翻转 (1,2)、(1,1)、(2,2)，得第一行 0,1；第二行 1,1。</div>
    <div class="step">再 M(2,1) 翻转 (2,1)、(1,1)、(2,2)，得第一行 1,1；第二行 0,0。</div>
    <div class="step"><b>（Ⅱ）</b> 第一步要让第 1 行 0,1,0 变 0：M(2,j) 对第 1 行只翻转第 j 列，所以只需做 M(2,2)。</div>
    <div class="step">做完后：第 1 行 0,0,0；第 2 行 1,1,1；第 3 行 0,1,0。</div>
    <div class="step">第二步要让第 2 行全 0：M(3,j) 对第 2 行只翻转第 j 列，所以做 M(3,1)、M(3,2)、M(3,3)。</div>
    <div class="step">这三步对第 3 行只在第 2 列翻转，所以第 3 行由 0,1,0 变为 0,0,0。</div>
    <div class="step">最终第 3 行三个数都是 0。</div>
    <div class="step"><b>（Ⅲ）是。</b> 先证明“任意单格表都可解”。从全 0 表出发，下面三组操作分别只让一个格子变为 1：</div>
    <div class="step">① 角格 (1,1)：依次做
      M(1,1)、M(1,3)、M(2,3)、M(3,1)、M(3,2)，只有 (1,1) 被翻转奇数次；</div>
    <div class="step">② 边格 (1,2)：依次做
      M(2,2)、M(3,1)、M(3,2)、M(3,3)，只有 (1,2) 被翻转奇数次；</div>
    <div class="step">③ 中心格 (2,2)：依次做
      M(1,2)、M(2,1)、M(2,2)、M(2,3)、M(3,2)，只有 (2,2) 被翻转奇数次。</div>
    <div class="step">由旋转、轴对称，四个角格、四个边格分别同理可得，所以任意单格表都可解。</div>
    <div class="step">而任意初始表格都可看成若干“单格为 1”的表格的叠加（同一格出现两次就抵消）。把对应的操作组全部叠加执行，每个格子的翻转次数恰好等于它初始为 1 的次数（奇偶性相同），最终全部变为 0。</div>
    <div class="step">所以 n=3 时任意初始表格均可解。</div>
    <div class="note">本质：9 个操作向量在模 2 意义下线性无关，覆盖全部 2⁹ 种表格；上面的“单格构造 + 叠加”是它的初等说法。</div>
  `}

};
