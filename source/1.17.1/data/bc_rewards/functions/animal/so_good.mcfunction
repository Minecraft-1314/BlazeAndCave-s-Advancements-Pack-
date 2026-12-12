execute if score reward bac_settings matches 1 run give @s minecraft:cooked_chicken 2
execute if score reward bac_settings matches 1 run tellraw @s {"color":"green","text":" +2 ","extra":[{"text":"item.minecraft.cooked_chicken"}]}
scoreboard players add @s bac_advancements 1
