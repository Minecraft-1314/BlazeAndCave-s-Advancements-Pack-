execute if score reward bac_settings matches 1 run give @s minecraft:bone 8
execute if score reward bac_settings matches 1 run tellraw @s {"color":"green","text":" +8 ","extra":[{"text":"物品.minecraft.bone"}]}
execute if score reward bac_settings matches 1 run give @s minecraft:arrow 16
execute if score reward bac_settings matches 1 run tellraw @s {"color":"green","text":" +16 ","extra":[{"text":"item.minecraft.arrow"}]}
execute if score reward bac_settings matches 1 run give @s minecraft:enchanted_book{StoredEnchantments:[{id:"minecraft:power",lvl:2}]} 1
execute if score reward bac_settings matches 1 run tellraw @s {"color":"green","text":" +1 ","extra":[{"text":"结界.minecraft.power"},{"text":" "},{"text":"结界.2级"},{"text":" "},{"text":"item.minecraft.enchanted_book"}]}
execute if score exp bac_settings matches 1 run xp add @s 50
execute if score exp bac_settings matches 1 run tellraw @s {"color":"blue","text":" +50 ","extra":[{"text":"经验"}]}
scoreboard players add @s bac_advancements 1
