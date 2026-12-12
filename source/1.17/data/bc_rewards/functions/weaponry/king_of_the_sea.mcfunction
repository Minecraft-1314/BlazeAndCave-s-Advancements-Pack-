execute if score reward bac_settings matches 1 run give @s minecraft:trident 1
execute if score reward bac_settings matches 1 run tellraw @s {"color":"green","text":" +1 ","extra":[{"text":"物品.minecraft.三叉戟"}]}
execute if score exp bac_settings matches 1 run xp add @s 50
execute if score exp bac_settings matches 1 run tellraw @s {"color":"blue","text":" +50 ","extra":[{"text":"经验"}]}
scoreboard players add @s bac_advancements 1
