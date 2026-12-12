execute if score reward bac_settings matches 1 run give @s minecraft:egg 4
execute if score reward bac_settings matches 1 run tellraw @s {"color":"green","text":" +4 ","extra":[{"text":"物品.minecraft.eg"}]}
scoreboard players add @s bac_advancements 1
