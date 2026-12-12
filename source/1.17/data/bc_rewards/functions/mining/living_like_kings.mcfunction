execute if score reward bac_settings matches 1 run give @s minecraft:gold_ingot 2
execute if score reward bac_settings matches 1 run tellraw @s {"color":"green","text":" +2 ","extra":[{"text":"item.minecraft.gold_ingot"}]}
scoreboard players add @s bac_advancements 1
