execute if score reward bac_settings matches 1 run give @s minecraft:candle 8
execute if score reward bac_settings matches 1 run tellraw @s {"color":"green","text":" +8 ","extra":[{"text":"方块.minecraft.蜡烛"}]}
scoreboard players add @s bac_advancements 1