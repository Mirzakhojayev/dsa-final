// Editorial (Uzbek) and reference Python solution for each problem, keyed by slug.
//
// Editorial format: blocks separated by a blank line.
//   "## Title"    -> heading
//   "- item" lines -> bullet list
//   anything else  -> paragraph; `backticks` mark inline code
//
// Python solutions use the same function names and types as the starter code
// (starterCode.js), so they can be pasted straight into the editor.

const md = (...blocks) => blocks.join("\n\n");
const list = (...items) => items.map((item) => `- ${item}`).join("\n");

module.exports = {
  "two-sum": {
    editorial: md(
      "## G'oya",
      "Eng oddiy yechim — barcha juftliklarni tekshirish — `O(n^2)` vaqt oladi. Lekin har bir `nums[i]` uchun bizga faqat bitta narsa kerak: unga juft bo'ladigan son, ya'ni `target - nums[i]`, oldinroq uchraganmi?",
      "Buni tez bilish uchun ko'rilgan sonlarni indekslari bilan birga xesh-jadvalda (Python'da `dict`) saqlaymiz. Xesh-jadvaldan qidirish o'rtacha `O(1)` vaqt oladi.",
      "## Algoritm",
      list(
        "Bo'sh lug'at `seen` yaratamiz: son → uning indeksi.",
        "Massivni chapdan o'ngga aylanib chiqamiz va har bir `nums[i]` uchun `need = target - nums[i]` ni hisoblaymiz.",
        "Agar `need` lug'atda bo'lsa, javob topildi: `[seen[need], i]`.",
        "Aks holda `seen[nums[i]] = i` deb yozib, davom etamiz."
      ),
      "Sonni lug'atga tekshiruvdan keyin qo'shamiz — shunda bitta elementni o'zi bilan juftlab qo'ymaymiz.",
      "## Murakkablik",
      list("Vaqt: `O(n)` — har bir element bir marta ko'riladi.", "Xotira: `O(n)` — lug'at uchun.")
    ),
    solution: `def two_sum(nums: List[int], target: int) -> List[int]:
    seen = {}  # son -> indeks
    for i, num in enumerate(nums):
        need = target - num
        if need in seen:
            return [seen[need], i]
        seen[num] = i
    return []
`,
  },

  "reverse-linked-list": {
    editorial: md(
      "## G'oya",
      "Ro'yxatni bir marta aylanib chiqib, har bir tugunning `next` ko'rsatkichini teskari tomonga — oldingi tugunga — buramiz. Oxirgi tugun yangi bosh (head) bo'ladi.",
      "Buning uchun uchta ko'rsatkich kerak: `prev` (oldingi tugun), `curr` (joriy tugun) va `nxt` — `curr.next` ni o'zgartirishdan oldin keyingi tugunni yo'qotib qo'ymaslik uchun.",
      "## Algoritm",
      list(
        "`prev = None`, `curr = head` dan boshlaymiz.",
        "`curr` bo'sh bo'lmaguncha: `nxt = curr.next` ni saqlaymiz, `curr.next = prev` qilib burab qo'yamiz, so'ng `prev = curr` va `curr = nxt`.",
        "Sikl tugaganda `prev` teskari ro'yxatning boshi bo'ladi."
      ),
      "## Murakkablik",
      list("Vaqt: `O(n)` — har bir tugun bir marta ko'riladi.", "Xotira: `O(1)` — faqat bir nechta ko'rsatkich.")
    ),
    solution: `def reverse_list(head: Optional[ListNode]) -> Optional[ListNode]:
    prev = None
    curr = head
    while curr:
        nxt = curr.next   # keyingi tugunni saqlab qo'yamiz
        curr.next = prev  # ko'rsatkichni teskari buramiz
        prev = curr
        curr = nxt
    return prev
`,
  },

  "jump-game": {
    editorial: md(
      "## G'oya",
      "Ochko'z (greedy) yondashuv ishlaydi. Chapdan o'ngga yurib, hozirgacha yetib borish mumkin bo'lgan eng uzoq indeksni — `reach` ni — kuzatib boramiz.",
      "Agar biror `i` indeks `reach` dan katta bo'lib qolsa, demak unga hech qanday yo'l bilan yetib bo'lmaydi, oxirgi indeksga esa undan ham yetib bo'lmaydi.",
      "## Algoritm",
      list(
        "`reach = 0` dan boshlaymiz.",
        "Har bir `i` uchun: agar `i > reach` bo'lsa, `False` qaytaramiz.",
        "Aks holda `reach = max(reach, i + nums[i])` deb yangilaymiz.",
        "Sikl oxirigacha yetib kelsa, oxirgi indeks ham yetib bo'ladigan joyda — `True`."
      ),
      "## Murakkablik",
      list("Vaqt: `O(n)`.", "Xotira: `O(1)`.")
    ),
    solution: `def can_jump(nums: List[int]) -> bool:
    reach = 0  # hozirgacha yetib borish mumkin bo'lgan eng uzoq indeks
    for i, jump in enumerate(nums):
        if i > reach:
            return False
        reach = max(reach, i + jump)
    return True
`,
  },

  "valid-parentheses": {
    editorial: md(
      "## G'oya",
      "Eng oxirgi ochilgan qavs birinchi bo'lib yopilishi kerak — bu stek (stack) xususiyati: oxirgi kirgan birinchi chiqadi.",
      "Ochiq qavslarni stekka solamiz. Yopiq qavs kelganda u stek tepasidagi ochiq qavs bilan bir xil turda bo'lishi shart.",
      "## Algoritm",
      list(
        "Har bir yopiq qavsni mos ochig'iga bog'lovchi lug'at tuzamiz: `{')': '(', ']': '[', '}': '{'}`.",
        "Belgilarni birma-bir ko'rib chiqamiz. Ochiq qavs bo'lsa — stekka qo'shamiz.",
        "Yopiq qavs bo'lsa: stek bo'sh bo'lsa yoki tepasidagi qavs mos kelmasa — `False`. Aks holda tepasini olib tashlaymiz.",
        "Oxirida stek bo'sh bo'lsa, satr to'g'ri. Bo'sh bo'lmasa, yopilmay qolgan qavslar bor."
      ),
      "## Murakkablik",
      list("Vaqt: `O(n)`.", "Xotira: `O(n)` — eng yomon holatda barcha qavslar ochiq bo'ladi.")
    ),
    solution: `def is_valid(s: str) -> bool:
    pairs = {")": "(", "]": "[", "}": "{"}
    stack = []
    for ch in s:
        if ch in pairs:  # yopiq qavs
            if not stack or stack[-1] != pairs[ch]:
                return False
            stack.pop()
        else:            # ochiq qavs
            stack.append(ch)
    return not stack
`,
  },

  "search-a-2d-matrix": {
    editorial: md(
      "## G'oya",
      "Shartlarga ko'ra, matritsani qatorma-qator o'qisak, bitta tartiblangan massiv hosil bo'ladi. Demak, `m * n` uzunlikdagi \"virtual\" massivda ikkilik qidiruv (binary search) qilish mumkin.",
      "Virtual massivdagi `k`-indeks matritsadagi `matrix[k // n][k % n]` elementiga mos keladi, bu yerda `n` — ustunlar soni. Shuning uchun matritsani haqiqatan bitta massivga aylantirish shart emas.",
      "## Algoritm",
      list(
        "`lo = 0`, `hi = m * n - 1`.",
        "`lo <= hi` ekan: `mid = (lo + hi) // 2` va `value = matrix[mid // n][mid % n]`.",
        "`value == target` bo'lsa — `True`. `value < target` bo'lsa — `lo = mid + 1`, aks holda — `hi = mid - 1`.",
        "Sikl tugasa, son matritsada yo'q — `False`."
      ),
      "## Murakkablik",
      list("Vaqt: `O(log(m * n))`.", "Xotira: `O(1)`.")
    ),
    solution: `def search_matrix(matrix: List[List[int]], target: int) -> bool:
    m, n = len(matrix), len(matrix[0])
    lo, hi = 0, m * n - 1
    while lo <= hi:
        mid = (lo + hi) // 2
        value = matrix[mid // n][mid % n]  # virtual indeksdan qator va ustunga
        if value == target:
            return True
        if value < target:
            lo = mid + 1
        else:
            hi = mid - 1
    return False
`,
  },

  "container-with-most-water": {
    editorial: md(
      "## G'oya",
      "Ikki ko'rsatkich (two pointers) usuli: biri massiv boshida (`l`), biri oxirida (`r`). Ular orasidagi idishga `min(height[l], height[r]) * (r - l)` suv sig'adi.",
      "Har qadamda pastroq chiziqni ichkariga suramiz. Nega? Balandroq chiziqni sursak, kenglik kamayadi, balandlik esa baribir pastroq chiziqdan oshmaydi — natija yaxshilanishi mumkin emas. Pastroq chiziqni sursak esa, balandroq chiziq topilib qolishi mumkin.",
      "## Algoritm",
      list(
        "`l = 0`, `r = n - 1`, `best = 0`.",
        "`l < r` ekan: joriy maydonni hisoblab, `best` ni yangilaymiz.",
        "`height[l] < height[r]` bo'lsa `l += 1`, aks holda `r -= 1`."
      ),
      "## Murakkablik",
      list("Vaqt: `O(n)` — har qadamda ko'rsatkichlardan biri siljiydi.", "Xotira: `O(1)`.")
    ),
    solution: `def max_area(height: List[int]) -> int:
    l, r = 0, len(height) - 1
    best = 0
    while l < r:
        best = max(best, min(height[l], height[r]) * (r - l))
        if height[l] < height[r]:
            l += 1  # pastroq chiziqni suramiz
        else:
            r -= 1
    return best
`,
  },

  "merge-intervals": {
    editorial: md(
      "## G'oya",
      "Oraliqlarni boshlanishi bo'yicha saralasak, bir-biri bilan kesishadigan oraliqlar ketma-ket keladi. Shunda har bir yangi oraliqni faqat natijadagi oxirgi oraliq bilan solishtirish kifoya.",
      "## Algoritm",
      list(
        "Oraliqlarni `start` bo'yicha saralaymiz.",
        "Har bir `[start, end]` uchun: natija bo'sh bo'lsa yoki oxirgi oraliq `start` dan oldin tugasa, uni yangi oraliq sifatida qo'shamiz.",
        "Aks holda oraliqlar kesishadi: oxirgi oraliqning oxirini `max(last_end, end)` gacha kengaytiramiz."
      ),
      "E'tibor bering: `[1,4]` va `[4,5]` kesishgan hisoblanadi, shuning uchun yangi oraliq faqat `last_end < start` bo'lganda boshlanadi.",
      "## Murakkablik",
      list("Vaqt: `O(n log n)` — saralash uchun.", "Xotira: `O(n)` — natija uchun.")
    ),
    solution: `def merge(intervals: List[List[int]]) -> List[List[int]]:
    intervals.sort(key=lambda interval: interval[0])
    merged = []
    for start, end in intervals:
        if not merged or merged[-1][1] < start:
            merged.append([start, end])  # yangi oraliq
        else:
            merged[-1][1] = max(merged[-1][1], end)  # kesishadi: kengaytiramiz
    return merged
`,
  },

  "maximum-depth-of-binary-tree": {
    editorial: md(
      "## G'oya",
      "Daraxtning chuqurligi — `1 + max(chap qism daraxt chuqurligi, o'ng qism daraxt chuqurligi)`, bo'sh daraxtning chuqurligi esa `0`. Bu ta'rif to'g'ridan-to'g'ri rekursiv yechimga (DFS) aylanadi.",
      "Lekin daraxtda `10^4` tagacha tugun bo'lishi mumkin, Python esa standart holatda rekursiyani taxminan 1000 qadam bilan cheklaydi. Shuning uchun daraxtni qatlamma-qatlam (BFS) aylanib chiqamiz: nechta qatlam bo'lsa, chuqurlik shuncha.",
      "## Algoritm",
      list(
        "Daraxt bo'sh bo'lsa, `0` qaytaramiz.",
        "Birinchi qatlam — faqat `root`. `depth = 0`.",
        "Qatlam bo'sh bo'lmaguncha: `depth` ni 1 ga oshiramiz va keyingi qatlamni joriy qatlamdagi tugunlarning barcha bolalaridan tuzamiz.",
        "Oxirida `depth` — javob."
      ),
      "## Murakkablik",
      list(
        "Vaqt: `O(n)` — har bir tugun bir marta ko'riladi.",
        "Xotira: `O(w)` — `w` eng keng qatlamdagi tugunlar soni."
      )
    ),
    solution: `def max_depth(root: Optional[TreeNode]) -> int:
    if root is None:
        return 0
    depth = 0
    level = [root]
    while level:
        depth += 1
        # keyingi qatlam: joriy qatlamdagi tugunlarning barcha bolalari
        level = [child for node in level for child in (node.left, node.right) if child]
    return depth
`,
  },

  "best-time-to-buy-and-sell-stock": {
    editorial: md(
      "## G'oya",
      "Har bir kunni sotish kuni deb tasavvur qilamiz. Unda eng yaxshi xarid narxi — shu kungacha bo'lgan eng arzon narx.",
      "Demak, massivni bir marta aylanib chiqib, hozirgacha uchragan eng kichik narxni va eng katta foydani kuzatib borish kifoya.",
      "## Algoritm",
      list(
        "`min_price` ni cheksiz katta son, `best = 0` deb olamiz.",
        "Har bir `price` uchun: `min_price = min(min_price, price)`.",
        "So'ng bugun sotsak qancha foyda bo'lishini hisoblaymiz: `best = max(best, price - min_price)`."
      ),
      "Narxlar faqat tushib borsa, `best` `0` bo'lib qoladi — bu \"hech narsa sotib olmaslik\"ka mos.",
      "## Murakkablik",
      list("Vaqt: `O(n)`.", "Xotira: `O(1)`.")
    ),
    solution: `def max_profit(prices: List[int]) -> int:
    min_price = float("inf")  # hozirgacha eng arzon narx
    best = 0
    for price in prices:
        min_price = min(min_price, price)
        best = max(best, price - min_price)
    return best
`,
  },

  subsets: {
    editorial: md(
      "## G'oya",
      "Har bir element uchun ikki tanlov bor: uni qism to'plamga kiritamiz yoki kiritmaymiz. Shuning uchun `n` ta elementdan jami `2^n` ta qism to'plam hosil bo'ladi.",
      "Ularni bosqichma-bosqich quramiz: bo'sh to'plamdan boshlaymiz va har bir yangi son uchun hozirgacha bor barcha qism to'plamlarning nusxasiga shu sonni qo'shamiz.",
      "## Algoritm",
      list(
        "`result = [[]]` — faqat bo'sh to'plam.",
        "Har bir `num` uchun: `result` dagi har bir to'plamga `num` ni qo'shib, yangi to'plamlarni `result` ga qo'shamiz.",
        "Masalan, `[1, 2]` uchun: `[[]]` → `[[], [1]]` → `[[], [1], [2], [1, 2]]`."
      ),
      "Xuddi shu natijaga backtracking (orqaga qaytish) bilan ham erishish mumkin: har bir qadamda elementni olish yoki olmaslikni rekursiv sinab ko'ramiz.",
      "## Murakkablik",
      list(
        "Vaqt: `O(n * 2^n)` — `2^n` ta to'plam, har biri `n` tagacha element.",
        "Xotira: `O(n * 2^n)` — javobning o'zi."
      )
    ),
    solution: `def subsets(nums: List[int]) -> List[List[int]]:
    result = [[]]
    for num in nums:
        # mavjud har bir to'plamga num ni qo'shib, yangi to'plamlar hosil qilamiz
        result += [subset + [num] for subset in result]
    return result
`,
  },
};
