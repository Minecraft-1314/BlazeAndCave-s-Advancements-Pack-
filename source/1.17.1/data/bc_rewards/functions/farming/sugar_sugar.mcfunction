execute if score reward bac_settings matches 1 run give @s minecraft:sugar_cane 4
execute if score reward bac_settings matches 1 run tellraw @s {"color":"green","text":" +4 ","extra":[{"text":"块.minecraft.sugar_cane"}]}
scoreboard players add @s bac_advancements 1
